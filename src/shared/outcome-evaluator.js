'use strict';

/**
 * Deterministic outcome evaluation shared by the browser demo, Forge backend,
 * Rovo actions and automated tests. Only accepted outcome-measurement evidence
 * inside the measurement window can prove a numeric or boolean target.
 */
(function attach(root, factory) {
  const api = factory();
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  if (root) root.OrbinexEvaluator = api;
})(typeof globalThis !== 'undefined' ? globalThis : this, function createEvaluator() {
  const VERDICTS = Object.freeze({
    ACHIEVED: 'ACHIEVED',
    NOT_ACHIEVED: 'NOT_ACHIEVED',
    UNVERIFIED: 'UNVERIFIED',
    DECISION_DEBT: 'DECISION_DEBT',
    MONITORING: 'MONITORING',
  });

  const COMPARATORS = Object.freeze({
    lt: { label: 'less than', test: (a, b) => a < b },
    lte: { label: 'less than or equal to', test: (a, b) => a <= b },
    gt: { label: 'greater than', test: (a, b) => a > b },
    gte: { label: 'greater than or equal to', test: (a, b) => a >= b },
    eq: { label: 'equal to', test: (a, b) => a === b },
    neq: { label: 'not equal to', test: (a, b) => a !== b },
  });

  function toDate(value) {
    if (!value) return null;
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }

  function toFiniteNumber(value) {
    if (typeof value === 'number') return Number.isFinite(value) ? value : null;
    if (typeof value === 'string' && value.trim() !== '') {
      const parsed = Number(value.trim().replace(/,/g, ''));
      return Number.isFinite(parsed) ? parsed : null;
    }
    return null;
  }

  function withinWindow(evidence, decision) {
    const measuredAt = toDate(evidence.measuredAt);
    if (!measuredAt) return false;
    const start = toDate(decision.measurementStart);
    const end = toDate(decision.measurementDeadline);
    if (start && measuredAt < start) return false;
    if (end && measuredAt > end) return false;
    return true;
  }

  function isOutcomeEvidence(item, decision) {
    if (!item || item.decisionId !== decision.id) return false;
    if (item.evidenceType !== 'outcome_measurement') return false;
    if (item.verificationStatus !== 'accepted') return false;
    if (!withinWindow(item, decision)) return false;
    if (decision.metricType === 'boolean') return typeof item.observedValue === 'boolean';
    return toFiniteNumber(item.observedValue) !== null;
  }

  function targetSatisfied(decision, observedValue) {
    if (decision.metricType === 'boolean') {
      const target = decision.targetValue === true || decision.targetValue === 'true';
      const actual = observedValue === true || observedValue === 'true';
      return actual === target;
    }
    const comparator = COMPARATORS[decision.comparator || 'lte'];
    const actual = toFiniteNumber(observedValue);
    const target = toFiniteNumber(decision.targetValue);
    if (!comparator || actual === null || target === null) return null;
    return comparator.test(actual, target);
  }

  function formatTarget(decision) {
    if (decision.metricType === 'boolean') return decision.targetValue ? 'True' : 'False';
    const comparator = COMPARATORS[decision.comparator || 'lte'];
    const target = decision.targetValue ?? '—';
    return `${comparator ? comparator.label : 'compared with'} ${target}${decision.unit ? ` ${decision.unit}` : ''}`;
  }

  function evaluateDecision(decision, evidenceItems, nowValue) {
    const now = toDate(nowValue) || new Date();
    const evidence = Array.isArray(evidenceItems) ? evidenceItems : [];
    const accepted = evidence.filter((item) => isOutcomeEvidence(item, decision));
    const latest = accepted
      .slice()
      .sort((a, b) => (toDate(b.measuredAt)?.getTime() || 0) - (toDate(a.measuredAt)?.getTime() || 0))[0] || null;

    const reviewDeadline = toDate(decision.reviewDeadline || decision.measurementDeadline);
    const measurementDeadline = toDate(decision.measurementDeadline);
    const ownerPresent = Boolean(String(decision.owner || '').trim());
    const hasTarget = decision.metricType === 'boolean'
      ? typeof decision.targetValue === 'boolean' || decision.targetValue === 'true' || decision.targetValue === 'false'
      : toFiniteNumber(decision.targetValue) !== null;
    const hasMeasurementPlan = Boolean(toDate(decision.measurementStart) && measurementDeadline);
    const missingRequirements = [];
    if (!ownerPresent) missingRequirements.push('an accountable owner');
    if (!hasTarget) missingRequirements.push('a valid outcome target');
    if (!hasMeasurementPlan) missingRequirements.push('a measurement window');
    if (!latest) missingRequirements.push('accepted outcome evidence');

    let verdict;
    let explanation;
    let actualValue = latest ? latest.observedValue : null;
    // This is completeness of the decision record, not a claim that the source is authentic.
    const evidenceCompleteness = [ownerPresent, hasTarget, hasMeasurementPlan, Boolean(latest)]
      .filter(Boolean).length * 25;

    if (reviewDeadline && now > reviewDeadline && missingRequirements.length > 0) {
      verdict = VERDICTS.DECISION_DEBT;
      explanation = `The review deadline passed without ${missingRequirements.join(', ')}. The business outcome cannot be verified yet.`;
    } else if (latest && hasTarget) {
      const achieved = targetSatisfied(decision, latest.observedValue);
      if (achieved === null) {
        verdict = VERDICTS.UNVERIFIED;
        explanation = 'The stored measurement or target is not valid for this metric type, so no verdict can be established.';
      } else if (measurementDeadline && now < measurementDeadline) {
        verdict = VERDICTS.MONITORING;
        explanation = `A measurement is available, but the measurement window remains open until ${measurementDeadline.toLocaleDateString()}. The result is being monitored, not treated as final.`;
      } else {
        verdict = achieved ? VERDICTS.ACHIEVED : VERDICTS.NOT_ACHIEVED;
        explanation = achieved
          ? `The latest accepted measurement (${actualValue}${decision.unit ? ` ${decision.unit}` : ''}) satisfies the target: ${formatTarget(decision)}.`
          : `The latest accepted measurement (${actualValue}${decision.unit ? ` ${decision.unit}` : ''}) does not satisfy the target: ${formatTarget(decision)}.`;
      }
    } else if (measurementDeadline && now > measurementDeadline) {
      verdict = VERDICTS.UNVERIFIED;
      explanation = 'The measurement window has ended, but there is not enough accepted outcome evidence to determine whether the target was reached.';
    } else {
      verdict = VERDICTS.MONITORING;
      explanation = 'The measurement window is active. Add accepted outcome evidence after the measurement has been observed.';
    }

    return {
      verdict,
      explanation,
      expectedValue: decision.targetValue ?? null,
      comparator: decision.comparator || null,
      actualValue,
      unit: decision.unit || '',
      measuredAt: latest ? latest.measuredAt : null,
      evidenceIds: latest ? [latest.id] : [],
      evidenceCount: accepted.length,
      evidenceCompleteness,
      sourceType: latest ? latest.sourceType : null,
      sourceReference: latest ? (latest.sourceReference || null) : null,
      evaluatedAt: now.toISOString(),
      missingRequirements,
    };
  }

  function implementationProgress(decision) {
    const issues = Array.isArray(decision.linkedJiraIssues) ? decision.linkedJiraIssues : [];
    const prs = Array.isArray(decision.linkedPullRequests) ? decision.linkedPullRequests : [];
    const total = issues.length + prs.length;
    const done = issues.filter((item) => /done|closed|resolved|complete/i.test(item.status || '')).length
      + prs.filter((item) => /merged|closed/i.test(item.status || '')).length;
    const inProgress = issues.filter((item) => /progress|review|testing/i.test(item.status || '')).length
      + prs.filter((item) => /open|review/i.test(item.status || '')).length;
    return {
      total,
      done,
      inProgress,
      percent: total ? Math.round((done / total) * 100) : 0,
      outstanding: Math.max(0, total - done),
    };
  }

  return {
    VERDICTS,
    COMPARATORS,
    toFiniteNumber,
    formatTarget,
    isOutcomeEvidence,
    targetSatisfied,
    evaluateDecision,
    implementationProgress,
  };
});
