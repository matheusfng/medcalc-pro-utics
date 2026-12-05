
import HyponatremiaCalculator from "../calculators/HyponatremiaCalculator";
import HypernatremiaCalculator from "../calculators/HypernatremiaCalculator";
import HeparinCalculator from "../calculators/HeparinCalculator";
import PotassiumCalculator from "../calculators/PotassiumCalculator";
import PhosphateCalculator from "../calculators/PhosphateCalculator";

const ElectrolytesSection = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-gray-700 mb-6">
        ⚗️ Eletrólitos & Coagulação
      </h2>
      <p className="text-xl text-center text-gray-700 mb-8">
        Calculadoras para correção de distúrbios hidroeletrolíticos e coagulação
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <HyponatremiaCalculator />
        <HypernatremiaCalculator />
        <PotassiumCalculator />
        <PhosphateCalculator />
        <HeparinCalculator />
      </div>
    </div>
  );
};

export default ElectrolytesSection;
