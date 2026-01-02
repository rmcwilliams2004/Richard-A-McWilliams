
import React, { useState } from 'react';
import { SuiteSidebar } from './SuiteSidebar';
import { MaterialSelector } from './cm1/MaterialSelector';
import { StandardsLibrary } from './cm1/StandardsLibrary';
import { DocumentRevisionControl } from './cm1/DocumentRevisionControl';
import { UnitConverter } from './cm1/UnitConverter';
import { FmeaAnalyzer } from './cm2/FmeaAnalyzer';
import { SpcTool } from './cm2/SpcTool';
import { RequirementsManager } from './cm2/RequirementsManager';
import { RcaTool } from './cm2/RcaTool';
import { UniversalPrePostProcessor } from './cm3/UniversalPrePostProcessor';
import { ScriptingEngine } from './cm3/ScriptingEngine';
import { DataVisualizationConsole } from './cm3/DataVisualizationConsole';
import { StructuralAnalysis } from './cm3/StructuralAnalysis';
import { Material, FmeaItem } from '../../types';
import { MOCK_FMEA_ITEMS } from '../../constants';
import { useOrg } from '../../contexts/OrganizationContext';

export const ToolSuite: React.FC = () => {
    const [activeTool, setActiveTool] = useState('cm1/material-selector');
    const { organization } = useOrg();
    
    // --- MASTER DATA MODEL STATE ---
    // CM-1: Active Material Context (shared with CM-3)
    const [activeMaterial, setActiveMaterial] = useState<Material | null>(null);
    
    // CM-2: Quality Data (shared between SPC and FMEA)
    const [fmeaItems, setFmeaItems] = useState<FmeaItem[]>(MOCK_FMEA_ITEMS);

    // --- INTEGRATION HANDLERS ---
    const handleSelectMaterialForAnalysis = (material: Material) => {
        setActiveMaterial(material);
        // Automatically switch to the analysis tool to demonstrate the workflow
        setActiveTool('cm3/analysis');
    };

    const handleSpcOutlier = () => {
        // Trigger a closed-loop update: If SPC detects an outlier, 
        // increase the 'Occurrence' score of a relevant failure mode.
        const targetId = 1; // Example: "Insufficient Torque"
        setFmeaItems(prev => prev.map(item => {
            if (item.id === targetId) {
                const newOcc = Math.min(10, item.occurrence + 2); // Increase occurrence
                return {
                    ...item,
                    occurrence: newOcc,
                    rpn: item.severity * newOcc * item.detection, // Recalculate RPN
                    actionStatus: 'Pending' // Re-open action
                };
            }
            return item;
        }));
        // Switch to FMEA tool to show the update
        setActiveTool('cm2/fmea');
        alert("ALERT: SPC Out-of-Control event detected! Linked FMEA Item #1 updated automatically.");
    };

    const renderActiveTool = () => {
        // Feature Gating for Enterprise-only module (simulated)
        if (activeTool === 'cm2/rca' && organization?.tier !== 'Enterprise') {
           return (
             <div className="h-full flex flex-col items-center justify-center text-center p-12 bg-gray-900 border border-purple-500 rounded-2xl shadow-2xl">
               <svg className="w-20 h-20 text-purple-400 mb-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 00-2 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
               <h2 className="text-3xl font-black text-white mb-2">SynapseGuard Enterprise Module</h2>
               <p className="text-gray-400 max-w-md mb-8">Root Cause Analysis and Automated Failure Reporting are exclusive to the Enterprise tier. Upgrade to protect your organization's intellectual property.</p>
               <button className="px-8 py-3 bg-brand-cyan text-white font-bold rounded-lg shadow-lg hover:bg-cyan-500 transition">Upgrade to Enterprise</button>
             </div>
           );
        }

        switch (activeTool) {
            // CM-1
            case 'cm1/material-selector':
                return <MaterialSelector onSelectForAnalysis={handleSelectMaterialForAnalysis} />;
            case 'cm1/standards-library':
                return <StandardsLibrary />;
            case 'cm1/drc':
                return <DocumentRevisionControl />;
            case 'cm1/unit-converter':
                return <UnitConverter />;
            // CM-2
            case 'cm2/fmea':
                return <FmeaAnalyzer items={fmeaItems} />;
            case 'cm2/spc':
                return <SpcTool onOutlierDetected={handleSpcOutlier} />;
            case 'cm2/req-mgmt':
                 return <RequirementsManager />;
            case 'cm2/rca':
                return <RcaTool />;
            // CM-3
            case 'cm3/pre-post':
                return <UniversalPrePostProcessor />;
            case 'cm3/scripting':
                return <ScriptingEngine />;
            case 'cm3/viz':
                return <DataVisualizationConsole />;
            case 'cm3/analysis':
                return <StructuralAnalysis activeMaterial={activeMaterial} />;
            default:
                return <MaterialSelector onSelectForAnalysis={handleSelectMaterialForAnalysis} />;
        }
    };

    return (
        <div className="flex h-[calc(100vh-81px)]">
            <SuiteSidebar activeTool={activeTool} onSelectTool={setActiveTool} />
            <main className="flex-1 p-6 overflow-y-auto">
                {renderActiveTool()}
            </main>
        </div>
    );
};
