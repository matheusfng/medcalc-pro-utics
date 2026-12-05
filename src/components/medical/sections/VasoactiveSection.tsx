import NorepinephrineCalculator from "../calculators/NorepinephrineCalculator";
import DopamineCalculator from "../calculators/DopamineCalculator";
import NitroprussideCalculator from "../calculators/NitroprussideCalculator";
import NitroglycerinCalculator from "../calculators/NitroglycerinCalculator";
import VasopressinCalculator from "../calculators/VasopressinCalculator";
import DobutamineCalculator from "../calculators/DobutamineCalculator";

const VasoactiveSection = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-gray-700 mb-6">
        💊 Drogas Vasoativas
      </h2>
      <p className="text-xl text-center text-gray-700 mb-8">
        Calculadoras para drogas vasoativas baseadas em SSC 2021
      </p>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <NorepinephrineCalculator />
        <DopamineCalculator />
        <NitroprussideCalculator />
        <NitroglycerinCalculator />
        <VasopressinCalculator />
        <DobutamineCalculator />
      </div>
    </div>
  );
};

export default VasoactiveSection;
