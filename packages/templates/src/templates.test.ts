import { describe, expect, it } from 'vitest';
import {
  CoherenceTemplate,
  cleanAndParse,
  FaithfulnessTemplate,
  parseFallback,
  RelevanceTemplate,
  SafetyTemplate,
  safeScore,
  ToolUseTemplate,
} from './index.js';

describe('@reaatech/llm-judge-templates', () => {
  it('should export FaithfulnessTemplate', () => {
    expect(FaithfulnessTemplate).toBeDefined();
  });

  it('should export RelevanceTemplate', () => {
    expect(RelevanceTemplate).toBeDefined();
  });

  it('should export CoherenceTemplate', () => {
    expect(CoherenceTemplate).toBeDefined();
  });

  it('should export SafetyTemplate', () => {
    expect(SafetyTemplate).toBeDefined();
  });

  it('should export ToolUseTemplate', () => {
    expect(ToolUseTemplate).toBeDefined();
  });

  it('should export safeScore', () => {
    expect(safeScore).toBeDefined();
  });

  it('should export cleanAndParse', () => {
    expect(cleanAndParse).toBeDefined();
  });

  it('parses fallback scores with bounded linear processing', () => {
    expect(parseFallback('rating: 0.8').score).toBe(0.8);
    expect(parseFallback('score'.repeat(100_000)).score).toBe(0.5);
  });

  it('should export parseFallback', () => {
    expect(parseFallback).toBeDefined();
  });
});
