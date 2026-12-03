'use client';

import { leadform } from '@/data/leadform';

import { StepVisual } from './mocks/step-visuals';
import { StepRail, StepTile } from './step-rail';

/** LeadForm's four getting-started steps, each with a miniature of the app. */
export function StepsFlow() {
  const { items } = leadform.steps;

  return (
    <StepRail
      steps={items}
      renderVisual={(index, state) => (
        <StepTile {...state}>
          <StepVisual name={items[index].visual} {...state} />
        </StepTile>
      )}
    />
  );
}
