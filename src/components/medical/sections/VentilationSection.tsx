
const VentilationSection = () => {
  return (
    <div>
      <h2 className="text-4xl font-bold text-center text-gray-700 mb-6">
        🫁 Ventilação Mecânica
      </h2>
      <p className="text-xl text-center text-gray-700 mb-8">
        Calculadoras para suporte ventilatório baseadas em ARDSnet
      </p>
      
      <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center text-gray-700">
        <div className="text-6xl mb-4">🚧</div>
        <h3 className="text-2xl font-semibold mb-4">Seção em Desenvolvimento</h3>
        <p className="text-lg opacity-80 mb-6">
          Calculadoras para ventilação mecânica e suporte respiratório em desenvolvimento.
        </p>
        <div className="bg-blue-500/20 rounded-lg p-6 text-left">
          <h4 className="font-semibold mb-3">Funcionalidades Planejadas:</h4>
          <ul className="space-y-2 text-sm">
            <li>• Protocolo ARDSnet (Volume Corrente)</li>
            <li>• Predição de Falência de VNI</li>
            <li>• Teste de Recrutabilidade Pulmonar</li>
            <li>• Cálculo de Driving Pressure</li>
            <li>• Índice de Oxigenação</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default VentilationSection;
