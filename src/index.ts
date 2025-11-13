// Main pipeline execution

import { generateWardrobe } from './agents/agent1';
import { generateOutfits } from './agents/agent2';
import { evaluateOutfits } from './agents/agent3';
import { refineOutfits } from './agents/agent4';
import { curateFinal } from './agents/agent5';
import { PipelineOutput } from './types';

function runPipeline(): PipelineOutput {
  console.log('Starting Wardrobe Pipeline...');

  // Agent 1: Wardrobe Architect
  const wardrobe = generateWardrobe();
  console.log(`Agent 1: Generated ${wardrobe.length} wardrobe items.`);

  // Agent 2: Outfit Builder
  const outfits = generateOutfits(wardrobe);
  console.log(`Agent 2: Generated ${outfits.length} outfit candidates.`);

  // Agent 3: Stylist Evaluator
  const scoredOutfits = evaluateOutfits(outfits);
  console.log(`Agent 3: Evaluated and filtered to ${scoredOutfits.length} scored outfits.`);

  // Agent 4: Stylist Refiner
  const refinedOutfits = refineOutfits(scoredOutfits, wardrobe);
  console.log(`Agent 4: Refined to Top 40 outfits.`);

  // Agent 5: Final Curator
  const result = curateFinal(refinedOutfits, wardrobe);
  console.log(`Agent 5: Curated Top 30 outfits and summary.`);

  return result;
}

// Run the pipeline and output JSON
const output = runPipeline();
console.log(JSON.stringify(output, null, 2));

// Executive Summary
console.log('\n--- Executive Summary ---');
console.log(`Generated a ${output.wardrobe_items_20_25.length}-item capsule wardrobe.`);
console.log(`Top 30 outfits average score: ${output.summary_top40.avgScore.toFixed(2)}`);
console.log(`Most used core item: ${output.summary_top40.mostUsedCoreItems[0]}`);
console.log(`Least used accent item: ${output.summary_top40.leastUsedAccentItems[0]}`);