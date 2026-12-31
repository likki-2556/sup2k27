import type { CompetitionEvent } from './engineeringDepartments';

const technicalCategories = new Set<CompetitionEvent['category']>([
  'Technical', 'Hackathon', 'Design & Build', 'Robotics / Combat',
]);

export function groupByEventType<T>(items: readonly T[], eventFor: (item: T) => CompetitionEvent) {
  const technical: T[] = [];
  const nonTechnical: T[] = [];

  for (const item of items) {
    const event = eventFor(item);
    const isTechnical = event.format === 'Technical' ||
      (event.format !== 'Non-technical' && technicalCategories.has(event.category));
    (isTechnical ? technical : nonTechnical).push(item);
  }

  return [
    { id: 'technical', label: 'Technical events', items: technical },
    { id: 'non-technical', label: 'Non-technical events', items: nonTechnical },
  ].filter(group => group.items.length > 0);
}
