import { Specs } from "../page_components/TabSection";

interface SpecsData {
  dataSpecs: Specs;
  descModel: string;
}

export default function SpecsTab({ dataSpecs, descModel }: SpecsData) {
  return (
    <div className="w-full gap-4 flex flex-col items-start justify-start pt-10 pb-10 px-6 md:pt-10 md:pb-40 md:px-24">
      <p className="text-bigger">{descModel}</p>

      <ul className="text-bigger list-disc pl-6">
        <li>Body Wood: {dataSpecs.bodyWood}</li>
        <li>Neck Wood: {dataSpecs.neckWood}</li>
        <li>Fingerboard: {dataSpecs.fingerboardWood}</li>
        <li>Pickups: {dataSpecs.pickups}</li>
        <li>Tuners: {dataSpecs.tuners}</li>
        <li>Scale Length: {dataSpecs.scaleLength}</li>
        <li>Bridge: {dataSpecs.bridge}</li>
      </ul>
    </div>
  );
}
