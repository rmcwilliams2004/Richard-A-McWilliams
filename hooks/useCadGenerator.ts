
import { useState, useCallback } from 'react';
import { generateCadData as performCadGeneration, parseApiError, runGeometryArchitect } from '../services/geminiService';
import { AnalysisResult, CadData, LogEntry, GeneratedDrawing, CadArchitectResponse } from '../types';

export const useCadGenerator = (addLog: (level: LogEntry['level'], message: string) => void) => {
  const [cadData, setCadData] = useState<CadData | null>(null);
  const [isCadLoading, setIsCadLoading] = useState<boolean>(false);
  const [cadError, setCadError] = useState<string | null>(null);
  
  const [architectResponse, setArchitectResponse] = useState<CadArchitectResponse | null>(null);
  const [isArchitectLoading, setIsArchitectLoading] = useState(false);

  const generateCad = useCallback(async (drawings: GeneratedDrawing[], result: AnalysisResult): Promise<CadData | null> => {
    setIsCadLoading(true);
    setCadError(null);
    setCadData(null);
    addLog('INFO', `Generating simulated CAD data for "${result.product_name}" from ${drawings.length} drawings...`);

    try {
      const data = await performCadGeneration(drawings, result);
      setCadData(data);
      addLog('INFO', 'Simulated CAD data generated successfully.');
      return data;
    } catch (e) {
      const errorMessage = parseApiError(e);
      setCadError(errorMessage);
      addLog('ERROR', `CAD data generation failed: ${errorMessage}`);
      return null;
    } finally {
      setIsCadLoading(false);
    }
  }, [addLog]);

  const generateGeometryArchitectRecipe = useCallback(async (userDescription: string, result: AnalysisResult, material?: string) => {
    setIsArchitectLoading(true);
    setArchitectResponse(null);
    addLog('INFO', `Geometry Architect: Translating functional requirements for "${userDescription}" into Text2CAD recipe.`);

    try {
        const context = `Product: ${result.product_name}. Summary: ${result.executive_summary}.`;
        const response = await runGeometryArchitect(userDescription, context, material);
        setArchitectResponse(response);
        addLog('INFO', 'Geometry Architect: Translation complete. Geometric recipe ready for review.');
    } catch (e) {
        const errorMessage = parseApiError(e);
        addLog('ERROR', `Geometry Architect failed: ${errorMessage}`);
        alert(`Failed to generate geometry recipe: ${errorMessage}`);
    } finally {
        setIsArchitectLoading(false);
    }
  }, [addLog]);

  const clearCad = useCallback(() => {
    setCadData(null);
    setCadError(null);
    setArchitectResponse(null);
  }, []);

  return { 
    cadData, 
    isCadLoading, 
    cadError, 
    generateCad, 
    clearCad, 
    architectResponse, 
    isArchitectLoading, 
    generateGeometryArchitectRecipe 
  };
};
