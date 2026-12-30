// Administrative routing helper only. It does NOT assess symptoms or clinical urgency.
export function suggestPriority(category = '') {
  const value = String(category).toLowerCase();
  if (['post-discharge','time-sensitive paperwork','care-team callback'].includes(value)) {
    return { priority:'Staff review', reason:'This request category is configured for direct staff review. A qualified staff member must decide the next step.' };
  }
  if (['medication question','new concern'].includes(value)) {
    return { priority:'Review soon', reason:'Patient-selected request category suggests staff should review scheduling. This is not a clinical urgency assessment.' };
  }
  return { priority:'Routine', reason:'No administrative escalation rule matched this selected category. Staff review is still required.' };
}
