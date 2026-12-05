
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import CalculatorCard from "../CalculatorCard";
import InputField from "../InputField";
import ResultDisplay from "../ResultDisplay";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { AlertTriangle } from "lucide-react";

const EmergencySection = () => {
  // IOT Calculator State
  const [iotWeight, setIotWeight] = useState("");
  const [iotResult, setIotResult] = useState("");

  // Glycemic Control State
  const [glucose, setGlucose] = useState("");
  const [glucoseWeight, setGlucoseWeight] = useState("");
  const [glucoseTarget, setGlucoseTarget] = useState("140-180");
  const [insulinDilution, setInsulinDilution] = useState("1");
  const [glucoseResult, setGlucoseResult] = useState("");

  // Nephroprotection State
  const [nephroWeight, setNephroWeight] = useState("");
  const [creatinine, setCreatinine] = useState("");
  const [hydrationProtocol, setHydrationProtocol] = useState("sf");
  const [nephroResult, setNephroResult] = useState("");

  // Phenytoin State
  const [phenyWeight, setPhenyWeight] = useState("");
  const [phenyDose, setPhenyDose] = useState("15");
  const [phenyRate, setPhenyRate] = useState("25");
  const [phenyResult, setPhenyResult] = useState("");

  const calculateIOT = () => {
    const weight = parseFloat(iotWeight);
    if (isNaN(weight) || weight <= 0) {
      setIotResult("<strong>Erro:</strong> Por favor, insira um peso válido.");
      return;
    }

    const lidocaine = (1.5 * weight).toFixed(1);
    const fentanyl = (2 * weight).toFixed(1);
    const ketamine = (2 * weight).toFixed(1);
    const etomidate = (0.3 * weight).toFixed(1);
    const propofol = (1.5 * weight).toFixed(1);
    const midazolam = (0.15 * weight).toFixed(1);
    const succinylcholine = (1 * weight).toFixed(1);
    const rocuronium = (1.2 * weight).toFixed(1);
    const atracurium = (0.5 * weight).toFixed(1);
    const cisatracurium = (0.2 * weight).toFixed(1);

    const result = `
      <strong>Doses para ${weight} kg:</strong><br><br>
      <strong>Pré-medicação (Opcional):</strong>
      <ul style="margin-left: 1rem;">
        <li>Lidocaína 1,5 mg/kg: <strong>${lidocaine} mg</strong></li>
        <li>Fentanil 2 mcg/kg: <strong>${fentanyl} mcg</strong></li>
      </ul>
      <strong>Indução:</strong>
      <ul style="margin-left: 1rem;">
        <li>Cetamina 2 mg/kg: <strong>${ketamine} mg</strong></li>
        <li>Etomidato 0,3 mg/kg: <strong>${etomidate} mg</strong></li>
        <li>Propofol 1,5 mg/kg: <strong>${propofol} mg</strong></li>
        <li>Midazolam 0,15 mg/kg: <strong>${midazolam} mg</strong></li>
      </ul>
      <strong>Bloqueio Neuromuscular:</strong>
      <ul style="margin-left: 1rem;">
        <li>Succinilcolina 1 mg/kg: <strong>${succinylcholine} mg</strong></li>
        <li>Rocurônio 1,2 mg/kg: <strong>${rocuronium} mg</strong></li>
        <li>Atracúrio 0,5 mg/kg: <strong>${atracurium} mg</strong></li>
        <li>Cisatracúrio 0,2 mg/kg: <strong>${cisatracurium} mg</strong></li>
      </ul>
    `;
    setIotResult(result);
  };

  const calculateGlucose = () => {
    const currentGlucose = parseFloat(glucose);
    const weight = parseFloat(glucoseWeight);
    const concentration = parseFloat(insulinDilution);

    if (isNaN(currentGlucose) || isNaN(weight) || currentGlucose <= 0 || weight <= 0) {
      setGlucoseResult("<strong>Erro:</strong> Insira valores válidos para glicemia e peso.");
      return;
    }

    const lowerTarget = glucoseTarget === "110-140" ? 110 : 140;

    if (currentGlucose < lowerTarget) {
      setGlucoseResult("Glicemia dentro ou abaixo da meta. Não iniciar infusão contínua. Considerar correção de hipoglicemia se aplicável.");
      return;
    }

    const sensitivityFactor = 50;
    let doseUIPerHour = (currentGlucose - lowerTarget) / sensitivityFactor;
    doseUIPerHour = Math.max(0.5, doseUIPerHour);

    const infusionRate = doseUIPerHour / concentration;

    const result = `
      Para uma meta de ${glucoseTarget} mg/dL:<br>
      <strong>Iniciar Bomba de Insulina Contínua (BIC):</strong><br>
      • Dose: <strong>${doseUIPerHour.toFixed(2)} UI/hora</strong><br>
      • Velocidade de Infusão: <strong>${infusionRate.toFixed(2)} mL/hora</strong>
      <br><br>
      <small><strong>Atenção:</strong> Este é um cálculo inicial. Ajustar a cada 1-2h conforme protocolo institucional e evolução glicêmica.</small>
    `;
    setGlucoseResult(result);
  };

  const calculateNephroprotection = () => {
    const weight = parseFloat(nephroWeight);
    const creat = parseFloat(creatinine);

    if (isNaN(weight) || isNaN(creat) || weight <= 0 || creat < 0) {
      setNephroResult("<strong>Erro:</strong> Insira valores válidos para peso e creatinina.");
      return;
    }

    let result = "";
    if (hydrationProtocol === "sf") {
      const infusionRate = (1 * weight).toFixed(1);
      result = `
        <strong>Protocolo com Soro Fisiológico 0,9%:</strong><br>
        • Taxa de Infusão: <strong>${infusionRate} mL/hora</strong><br>
        • Duração: Iniciar 6-12 horas antes do contraste e manter por 6-12 horas após.<br>
        <small>Ajustar em pacientes com insuficiência cardíaca.</small>
      `;
    } else {
      const bolusRate = (3 * weight).toFixed(1);
      const maintenanceRate = (1 * weight).toFixed(1);
      result = `
        <strong>Protocolo com Bicarbonato de Sódio:</strong><br>
        <em>(Solução: 150 mEq de Bicarbonato em 850mL de Soro Glicosado 5%)</em><br>
        • <strong>Fase 1 (Bolus):</strong> Infundir a <strong>${bolusRate} mL/hora</strong> por 1 hora antes do contraste.<br>
        • <strong>Fase 2 (Manutenção):</strong> Reduzir para <strong>${maintenanceRate} mL/hora</strong> e manter por 6 horas após o procedimento.
      `;
    }
    setNephroResult(result);
  };

  const calculatePhenytoin = () => {
    const weight = parseFloat(phenyWeight);
    const doseMgKg = parseFloat(phenyDose);
    const rateMgMin = parseFloat(phenyRate);

    if (isNaN(weight) || isNaN(doseMgKg) || isNaN(rateMgMin) || weight <= 0) {
      setPhenyResult("<strong>Erro:</strong> Insira valores válidos.");
      return;
    }

    const totalDoseMg = (weight * doseMgKg).toFixed(0);
    const ampouleStandard = 250;
    const numAmpoules = (parseFloat(totalDoseMg) / ampouleStandard).toFixed(1);
    const totalVolume = (parseFloat(numAmpoules) * 5).toFixed(1);
    const infusionTimeMin = (parseFloat(totalDoseMg) / rateMgMin).toFixed(0);

    const result = `
      <strong>Plano de Hidantalização para ${weight} kg:</strong><br>
      • Dose de Ataque Total: <strong>${totalDoseMg} mg</strong> (${doseMgKg} mg/kg)<br>
      • Volume (ampolas de 250mg/5mL): <strong>${numAmpoules} ampolas</strong> (${totalVolume} mL)<br>
      <br>
      <strong>Plano de Infusão:</strong><br>
      • Diluir ${totalVolume} mL de Fenitoína em Soro Fisiológico 0,9% (volume total usualmente 100-250mL).<br>
      • Infundir a <strong>${rateMgMin} mg/min</strong>.<br>
      • Tempo Total de Infusão: <strong>~${infusionTimeMin} minutos</strong>.<br><br>
      <span style="color: #856404; font-weight: bold;">⚠️ Risco de hipotensão e arritmias. Monitorar ECG e PA continuamente durante a infusão. Não exceder 50 mg/min.</span>
    `;
    setPhenyResult(result);
  };

  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-gray-700 mb-6">
        🚨 Emergência & Procedimentos
      </h2>
      <p className="text-xl text-center text-gray-700 mb-8">
        Calculadoras para situações de emergência e procedimentos críticos
      </p>

      <Alert className="mb-8 bg-yellow-100/20 backdrop-blur-md border-yellow-300/30">
        <AlertTriangle className="h-5 w-5 text-yellow-600" />
        <AlertDescription className="text-yellow-800 font-medium">
          <strong>⚠️ Disclaimer Médico:</strong> Estas calculadoras são ferramentas auxiliares baseadas em evidências científicas. 
          O julgamento clínico sempre prevalece sobre qualquer resultado calculado.
        </AlertDescription>
      </Alert>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <CalculatorCard title="Intubação Orotraqueal - Sequência Rápida" icon="🔴">
          <InputField
            label="Peso (kg):"
            value={iotWeight}
            onChange={setIotWeight}
            placeholder="Ex: 70"
            min={1}
            max={200}
          />

          <Tabs defaultValue="premedication" className="mt-4">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="premedication">Pré-medicação</TabsTrigger>
              <TabsTrigger value="induction">Indução</TabsTrigger>
              <TabsTrigger value="paralysis">Bloqueio</TabsTrigger>
            </TabsList>
            
            <TabsContent value="premedication" className="mt-4">
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <strong>Pré-medicação (Opcional):</strong><br />
                • Lidocaína: 1,5 mg/kg (reduz laringoespasmo)<br />
                • Fentanil: 2 mcg/kg (analgesia)
              </div>
            </TabsContent>
            
            <TabsContent value="induction" className="mt-4">
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <strong>Agentes de Indução:</strong><br />
                • Cetamina 2 mg/kg (estável hemodinamicamente)<br />
                • Etomidato 0,3 mg/kg (padrão ouro)<br />
                • Propofol 1,5 mg/kg (evitar se instável)<br />
                • Midazolam 0,15 mg/kg (alternativa)
              </div>
            </TabsContent>
            
            <TabsContent value="paralysis" className="mt-4">
              <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-400">
                <strong>Bloqueadores Neuromusculares:</strong><br />
                • Succinilcolina 1 mg/kg (1ª escolha)<br />
                • Rocurônio 1,2 mg/kg (alternativa)<br />
                • Atracúrio 0,5 mg/kg<br />
                • Cisatracúrio 0,2 mg/kg
              </div>
            </TabsContent>
          </Tabs>

          <Button onClick={calculateIOT} className="w-full mt-6 bg-medical-blue hover:bg-medical-darkBlue">
            Calcular Doses IOT
          </Button>

          <ResultDisplay 
            result={iotResult} 
            type="success" 
            reference="Ref: Guidelines ASA 2022, Medicina de Emergência"
          />
        </CalculatorCard>

        <CalculatorCard title="Controle Glicêmico Intensivo" icon="🍯">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Glicemia Atual (mg/dL):"
              value={glucose}
              onChange={setGlucose}
              placeholder="Ex: 180"
              min={40}
              max={600}
            />
            <InputField
              label="Peso (kg):"
              value={glucoseWeight}
              onChange={setGlucoseWeight}
              placeholder="Ex: 70"
              min={1}
              max={200}
            />
          </div>

          <InputField
            label="Meta Glicêmica:"
            type="select"
            value={glucoseTarget}
            onChange={setGlucoseTarget}
            options={[
              { value: "140-180", label: "140-180 mg/dL (Padrão UTI)" },
              { value: "110-140", label: "110-140 mg/dL (Controle Rigoroso)" }
            ]}
          />

          <InputField
            label="Insulina Regular Disponível:"
            type="select"
            value={insulinDilution}
            onChange={setInsulinDilution}
            options={[
              { value: "1", label: "100 UI em 100mL SF (1 UI/mL)" },
              { value: "0.5", label: "50 UI em 100mL SF (0,5 UI/mL)" }
            ]}
          />

          <Button onClick={calculateGlucose} className="w-full mt-6 bg-medical-blue hover:bg-medical-darkBlue">
            Calcular Insulina
          </Button>

          <ResultDisplay 
            result={glucoseResult} 
            type="success" 
            reference="Ref: ADA/ESICM Consensus 2022"
          />
        </CalculatorCard>

        <CalculatorCard title="Prevenção Nefropatia por Contraste" icon="🫘">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Peso (kg):"
              value={nephroWeight}
              onChange={setNephroWeight}
              placeholder="Ex: 70"
              min={1}
              max={200}
            />
            <InputField
              label="Creatinina (mg/dL):"
              value={creatinine}
              onChange={setCreatinine}
              placeholder="Ex: 1.2"
              min={0.5}
              max={10}
              step={0.1}
            />
          </div>

          <InputField
            label="Protocolo de Hidratação:"
            type="select"
            value={hydrationProtocol}
            onChange={setHydrationProtocol}
            options={[
              { value: "sf", label: "Soro Fisiológico 0,9%" },
              { value: "bicarbonato", label: "Bicarbonato de Sódio 8,4%" }
            ]}
          />

          <Button onClick={calculateNephroprotection} className="w-full mt-6 bg-medical-blue hover:bg-medical-darkBlue">
            Calcular Nefroproteção
          </Button>

          <ResultDisplay 
            result={nephroResult} 
            type="success" 
            reference="Ref: KDIGO Guidelines 2024, ESC/EAS 2023"
          />
        </CalculatorCard>

        <CalculatorCard title="Hidantalização (Fenitoína)" icon="⚡">
          <div className="grid grid-cols-2 gap-4">
            <InputField
              label="Peso (kg):"
              value={phenyWeight}
              onChange={setPhenyWeight}
              placeholder="Ex: 70"
              min={1}
              max={200}
            />
            <InputField
              label="Dose de Ataque:"
              type="select"
              value={phenyDose}
              onChange={setPhenyDose}
              options={[
                { value: "15", label: "15 mg/kg (padrão)" },
                { value: "18", label: "18 mg/kg (status epilepticus)" },
                { value: "20", label: "20 mg/kg (refratário)" }
              ]}
            />
          </div>

          <InputField
            label="Taxa de Infusão:"
            type="select"
            value={phenyRate}
            onChange={setPhenyRate}
            options={[
              { value: "25", label: "25 mg/min (padrão)" },
              { value: "35", label: "35 mg/min (intermediária)" },
              { value: "50", label: "50 mg/min (máxima)" }
            ]}
          />

          <Alert className="mt-4 bg-yellow-50 border-yellow-200">
            <AlertTriangle className="h-4 w-4 text-yellow-600" />
            <AlertDescription className="text-yellow-800">
              ⚠️ Monitoramento obrigatório: ECG contínuo e PA durante infusão
            </AlertDescription>
          </Alert>

          <Button onClick={calculatePhenytoin} className="w-full mt-6 bg-medical-blue hover:bg-medical-darkBlue">
            Calcular Hidantalização
          </Button>

          <ResultDisplay 
            result={phenyResult} 
            type="success" 
            reference="Ref: Neurocritical Care Society 2023"
          />
        </CalculatorCard>
      </div>
    </div>
  );
};

export default EmergencySection;
