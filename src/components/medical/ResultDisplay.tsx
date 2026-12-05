
import { Alert, AlertDescription } from "@/components/ui/alert";
import { CheckCircle, AlertTriangle, XCircle, Info } from "lucide-react";

interface ResultDisplayProps {
  result: string;
  type?: 'success' | 'warning' | 'error' | 'info';
  reference?: string;
}

const ResultDisplay = ({ result, type = 'info', reference }: ResultDisplayProps) => {
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-success" />;
      case 'warning':
        return <AlertTriangle className="h-5 w-5 text-warning" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-destructive" />;
      default:
        return <Info className="h-5 w-5 text-primary" />;
    }
  };

  const getColorClasses = () => {
    switch (type) {
      case 'success':
        return 'border-success/20 bg-success/5 text-success-foreground';
      case 'warning':
        return 'border-warning/20 bg-warning/5 text-warning-foreground';
      case 'error':
        return 'border-destructive/20 bg-destructive/5 text-destructive-foreground';
      default:
        return 'border-primary/20 bg-primary/5 text-foreground';
    }
  };

  if (!result) return null;

  // Extract numerical value for enhanced display
  const extractValue = (htmlString: string) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const strongElement = doc.querySelector('strong[style*="font-size: 1.5em"]');
    if (strongElement) {
      const match = strongElement.textContent?.match(/([0-9.,]+)\s*([a-zA-Z/]+)/);
      if (match) {
        return { value: match[1], unit: match[2] };
      }
    }
    return null;
  };

  const extractedValue = extractValue(result);

  return (
    <div className="spacing-content">
      {/* Primary result display - enhanced for quick scanning */}
      {extractedValue ? (
        <div className="result-primary">
          <div className="space-y-2">
            <div className="text-caption">Velocidade de Infusão</div>
            <div className="flex items-baseline justify-center">
              <span className="result-value">{extractedValue.value}</span>
              <span className="result-unit">{extractedValue.unit}</span>
            </div>
          </div>
        </div>
      ) : (
        <Alert className={`border-l-4 rounded-xl shadow-sm transition-all duration-200 ${getColorClasses()}`}>
          <div className="flex items-start space-x-4">
            {getIcon()}
            <AlertDescription className="flex-1 font-medium">
              <div dangerouslySetInnerHTML={{ __html: result }} />
            </AlertDescription>
          </div>
        </Alert>
      )}
      
      {/* Secondary information */}
      {reference && (
        <div className="text-micro text-muted-foreground p-3 bg-muted/30 rounded-lg border border-border/30">
          <strong>Referência:</strong> {reference}
        </div>
      )}
    </div>
  );
};

export default ResultDisplay;
