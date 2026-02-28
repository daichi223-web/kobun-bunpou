import type { ContentBlock } from "../../types/topic";
import { TextBlockView } from "./blocks/TextBlock";
import { ConjugationTableView } from "./blocks/ConjugationTable";
import { ConnectionMapView } from "./blocks/ConnectionMap";
import { MnemonicCardView } from "./blocks/MnemonicCard";
import { ExampleSentenceView } from "./blocks/ExampleSentence";
import { TipBoxView } from "./blocks/TipBox";
import { ComparisonTableView } from "./blocks/ComparisonTable";
import { FlowchartView } from "./blocks/FlowchartView";
import { KeyPointCardView } from "./blocks/KeyPointCard";
import { CalloutCardView } from "./blocks/CalloutCard";
import { RevealCardView } from "./blocks/RevealCard";
import { ChallengeCardView } from "./blocks/ChallengeCard";
import { DialogueView } from "./blocks/DialogueView";
import { FillTableView } from "./blocks/FillTableView";
import { IdentificationFlowView } from "./blocks/IdentificationFlowView";

interface StepRendererProps {
  block: ContentBlock;
  onStepComplete?: () => void;
}

/**
 * Renders a single ContentBlock based on its type.
 * Used in both "lesson" mode and "challenge adaptive explanation" mode.
 */
export function StepRenderer({ block, onStepComplete }: StepRendererProps) {
  switch (block.type) {
    case "text":
      return <TextBlockView {...block} />;
    case "conjugation-table":
      return <ConjugationTableView {...block} />;
    case "connection-map":
      return <ConnectionMapView {...block} />;
    case "mnemonic":
      return <MnemonicCardView {...block} />;
    case "example":
      return <ExampleSentenceView {...block} />;
    case "tip":
      return <TipBoxView {...block} />;
    case "comparison":
      return <ComparisonTableView {...block} />;
    case "flowchart":
      return <FlowchartView {...block} />;
    case "key-point":
      return <KeyPointCardView {...block} />;
    case "callout":
      return <CalloutCardView {...block} />;
    case "reveal":
      return <RevealCardView {...block} onComplete={onStepComplete} />;
    case "challenge":
      return <ChallengeCardView {...block} onComplete={onStepComplete} />;
    case "dialogue":
      return <DialogueView {...block} onComplete={onStepComplete} />;
    case "fill-table":
      return <FillTableView {...block} />;
    case "identification-flow":
      return <IdentificationFlowView {...block} onComplete={onStepComplete} />;
    default:
      return null;
  }
}
