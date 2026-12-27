import type { ComponentType } from 'react';
import { ActionExplorer } from './ActionExplorer';
import { VariationalExplorer } from './VariationalExplorer';
import { LorentzExplorer } from './LorentzExplorer';
import { EnergyLab } from './EnergyLab';
import { VectorFieldExplorer } from './VectorFieldExplorer';
import { DoubleSlitExplorer } from './DoubleSlitExplorer';
import { LandauerExplorer, ReversibleGateLab } from './LandauerExplorer';
import { EquivalencePrincipleLab } from './EquivalencePrincipleLab';
import { WavefunctionExplorer } from './WavefunctionExplorer';
import { BlochSphere3D } from './BlochSphere3D';
import { QuantumCircuitLab } from './QuantumCircuitLab';
import { CorrespondenceExplorer } from './CorrespondenceExplorer';
import { VectorExplorer } from './VectorExplorer';
import { MatrixTransformer } from './MatrixTransformer';
import { CalculatorWorkbench } from './CalculatorWorkbench';
import { DistributionExplorer } from './DistributionExplorer';
import { BayesExplorer } from './BayesExplorer';
import { GradientDescentLab } from './GradientDescentLab';

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const WIDGET_REGISTRY: Record<string, ComponentType<any>> = {
  ActionExplorer, VariationalExplorer, LorentzExplorer, EnergyLab, VectorFieldExplorer, DoubleSlitExplorer,
  LandauerExplorer, ReversibleGateLab, EquivalencePrincipleLab, WavefunctionExplorer, BlochSphere3D,
  QuantumCircuitLab, CorrespondenceExplorer, VectorExplorer, MatrixTransformer, CalculatorWorkbench,
  LinearAlgebraCalculator: CalculatorWorkbench,
  DistributionExplorer, BayesExplorer, GradientDescentLab,
};

export const WIDGET_CHOICES = Object.keys(WIDGET_REGISTRY);
