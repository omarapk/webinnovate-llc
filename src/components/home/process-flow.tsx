'use client';

import { StepRail, StepTile } from '@/components/leadform/step-rail';
import { home } from '@/data/home';

import { ProcessVisual } from './mocks/process-visuals';

/** The four stages of an engagement on the progress rail. */
export function ProcessFlow() {
  const { items } = home.process;

  return (
    <StepRail
      steps={items}
      renderVisual={(index, state) => (
        <StepTile {...state}>
          <ProcessVisual name={items[index].visual} {...state} />
        </StepTile>
      )}
    />
  );
}
