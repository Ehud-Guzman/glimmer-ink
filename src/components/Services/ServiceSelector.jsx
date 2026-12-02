import { useMemo, useState } from "react";
import { Link } from "@/components/ui/SlashLink";
import { Check, ArrowRight, Calculator, Gift } from "lucide-react";
import {
  servicePricing as services,
  featurePricing as features,
  budgetLimits as BUDGET_LIMITS,
  budgetRanges,
} from "@/data/pricing";
import { applyOffer } from "@/data/seasons";
import { useSeason } from "@/utils/season";
import { formatNumber } from "@/utils/format";

const ServiceSelector = () => {
  const [selectedService, setSelectedService] = useState(null);
  const [selectedFeatures, setSelectedFeatures] = useState([]);
  const [budget, setBudget] = useState("starter");
  const { offer } = useSeason();

  const isIncluded = (featureId) =>
    !!selectedService?.includedFeatures?.includes(featureId);

  const toggleFeature = (id) => {
    if (isIncluded(id)) return; // already priced into the base — nothing to toggle
    setSelectedFeatures((prev) =>
      prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]
    );
  };

  const estimateCost = () => {
    if (!selectedService) return 0;

    const base = selectedService.basePrice;
    const extras = selectedFeatures.reduce((sum, id) => {
      if (isIncluded(id)) return sum; // don't double-charge for what's already in the base
      const feature = features.find((f) => f.id === id);
      return sum + (feature?.price || 0);
    }, 0);

    return base + extras;
  };

  const estimateTimeline = () => {
    if (!selectedService) return 0;
    return selectedService.timeline + Math.ceil(selectedFeatures.length * 0.5);
  };

  const estimate = estimateCost();
  const selectedBudgetRange = budgetRanges.find((range) => range.id === budget) ?? budgetRanges[0];
  const budgetFeedback = useMemo(() => {
    if (!selectedService) {
      return {
        tone: "text-gray-500 dark:text-gray-400 dark:text-gray-400",
        message: "Choose a service to compare the estimate with your budget.",
      };
    }

    const limits = BUDGET_LIMITS[budget];

    if (estimate < limits.min) {
      return {
        tone: "text-amber-700 dark:text-amber-400",
        message: "This scope is currently below your selected budget range.",
      };
    }

    if (estimate > limits.max) {
      return {
        tone: "text-red-600 dark:text-red-400",
        message: "This scope is likely above your selected budget range.",
      };
    }

    return {
      tone: "text-green-700 dark:text-green-400",
      message: "This estimate fits inside your selected budget range.",
    };
  }, [budget, estimate, selectedService]);

  return (
    <section className="py-12 md:py-16 2xl:py-24 container-page max-w-5xl">
      <div className="text-center mb-12">
        <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 bg-primary/10 dark:bg-primary/20 rounded-full">
          <Calculator className="w-4 h-4 text-primary-dark dark:text-primary-light" />
          <span className="text-sm font-medium text-primary-dark dark:text-primary-light">
            Project Cost Estimator
          </span>
        </div>

        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Estimate Your Project
        </h2>
        <p className="text-gray-600 dark:text-gray-300">
          A starting point for the conversation — your fixed quote comes after we scope the details together.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* SERVICES */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Service Type</h3>
          <div className="space-y-3">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setSelectedService(service)}
                className={`w-full text-left p-4 rounded-xl border transition ${
                  selectedService?.id === service.id
                    ? "border-primary bg-primary/5"
                    : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-500"
                }`}
              >
                <div className="flex justify-between mb-1">
                  <span className="font-medium">{service.label}</span>
                  {selectedService?.id === service.id && (
                    <Check className="w-5 h-5 text-primary-dark dark:text-primary-light" />
                  )}
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-300">{service.description}</p>
                <p className="text-sm font-semibold mt-1">
                  From KES {formatNumber(service.basePrice)}
                </p>
              </button>
            ))}
          </div>
        </div>

        {/* FEATURES + BUDGET */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Optional Features</h3>
          <div className="space-y-3">
            {features.map((feature) => {
              const included = isIncluded(feature.id);
              return (
                <button
                  key={feature.id}
                  onClick={() => toggleFeature(feature.id)}
                  disabled={included}
                  className={`w-full text-left p-3 rounded-lg border transition ${
                    included
                      ? "border-primary/30 bg-primary/5 cursor-default"
                      : selectedFeatures.includes(feature.id)
                        ? "border-primary bg-primary/5"
                        : "border-gray-200 hover:border-gray-300 dark:border-gray-700 dark:hover:border-gray-500"
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <span className="font-medium">{feature.label}</span>
                    {included ? (
                      <span className="flex items-center gap-1 text-sm font-medium text-primary-dark dark:text-primary-light">
                        <Check className="w-4 h-4" /> Included
                      </span>
                    ) : (
                      <span className="text-sm text-gray-500 dark:text-gray-400">
                        +KES {formatNumber(feature.price)}
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          {selectedService?.includedFeatures?.length > 0 && (
            <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
              {selectedService.label} already bakes in{" "}
              {selectedService.includedFeatures
                .map((id) => features.find((f) => f.id === id)?.label)
                .filter(Boolean)
                .join(" + ")}{" "}
              — no need to add them again.
            </p>
          )}

          <div className="mt-8">
            <h3 className="text-lg font-semibold mb-4">Your Budget</h3>
            <div className="space-y-2">
              {budgetRanges.map((range) => (
                <label
                  key={range.id}
                  className="flex items-center p-3 border border-gray-200 dark:border-gray-700 rounded-lg cursor-pointer"
                >
                  <input
                    type="radio"
                    name="budget"
                    checked={budget === range.id}
                    onChange={() => setBudget(range.id)}
                    className="mr-3"
                  />
                  <div>
                    <div className="font-medium">{range.label}</div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">
                      {range.description}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        {/* ESTIMATE */}
        <div>
          <div className="sticky top-20 lg:top-28 bg-white dark:bg-gray-800 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 shadow-lg">
            <h3 className="text-lg font-semibold mb-6">Estimated Cost</h3>

            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <div className="text-2xl font-bold text-primary-dark dark:text-primary-light">
                  {estimateTimeline()}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Weeks</div>
              </div>

              <div className="text-center p-4 bg-gray-50 dark:bg-gray-900 rounded-xl">
                <div className="text-xl font-bold text-primary-dark dark:text-primary-light">
                  KES {formatNumber(estimate)}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-300">Estimated</div>
              </div>
            </div>

            {offer?.kind === "discount" && estimate > 0 && (
              <div className="mb-5 flex items-center gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900 dark:border-red-900/60 dark:bg-red-950/30 dark:text-red-100">
                <Gift className="h-4 w-4 shrink-0 text-red-600 dark:text-red-300" aria-hidden="true" />
                <p>
                  <strong className="font-semibold">
                    With the festive offer (−{offer.percent}%): KES {formatNumber(applyOffer(estimate, offer))}
                  </strong>{" "}
                  until {offer.until}.
                </p>
              </div>
            )}

            <div className="mb-5 rounded-xl bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 p-4">
              <div className="text-sm font-medium text-gray-900 dark:text-gray-100 mb-1">
                Selected budget: {selectedBudgetRange.label}
              </div>
              <p className={`text-sm ${budgetFeedback.tone}`}>{budgetFeedback.message}</p>
            </div>

            <Link
              to="/contact"
              className="w-full py-3 bg-primary text-white font-semibold rounded-lg flex items-center justify-center gap-2 hover:bg-primary-dark transition-colors"
            >
              Get Detailed Quote
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      <p className="mt-8 text-center text-sm text-gray-500 dark:text-gray-400">
        Prices are indicative and may adjust with scope and complexity.
      </p>
    </section>
  );
};

export default ServiceSelector;
