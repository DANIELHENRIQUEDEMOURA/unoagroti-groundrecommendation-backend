import { z } from 'zod';
import { ChemicalLaboratoryReportInterface } from './chemicalLaboratoryReport.js';
import { BiologicalLaboratoryReportInterface } from './biologicalLaboratoryReport.js';
import { PhysicalLaboratoryReportInterface } from './physicalLaboratoryReport.js';
import { PlotInterface } from './plot.js';
import { Recommendation, CLASSIFIERS, SoilQualityClasses, RecommendationAttributes } from '../models/Recommendation.js';
import { SoilAnalysis } from '../models/SoilAnalysis.js';
import { Plot } from '../models/Plot.js';

interface SoilAnalysisData {
    soilAnalysisId: number;
    plotId: number;
    chemicalLabReport: {
        id: number;
        phWater: ChemicalLaboratoryReportInterface['phWater'];
        smp: ChemicalLaboratoryReportInterface['smp'];
        relationCmMg: ChemicalLaboratoryReportInterface['relationCmMg'];
        clay: ChemicalLaboratoryReportInterface['clay'];
        organicMatter: ChemicalLaboratoryReportInterface['organicMatter'];
        pMgL: ChemicalLaboratoryReportInterface['pMgL'];
        kMgL: ChemicalLaboratoryReportInterface['kMgL'];
        ctcDm3: ChemicalLaboratoryReportInterface['ctcDm3'];
    };
    biologicalLabReport: {
        id: number;
        cbm: BiologicalLaboratoryReportInterface['cbm'];
        betaGlucosidase: BiologicalLaboratoryReportInterface['betaGlucosidase'];
        airPhosphatase: BiologicalLaboratoryReportInterface['airPhosphatase'];
        acidPhosphatase: BiologicalLaboratoryReportInterface['acidPhosphatase'];
        organicMatter: BiologicalLaboratoryReportInterface['organicMatter'];
    };
    physicalLabReport: {
        id: number;
        sand: PhysicalLaboratoryReportInterface['sand'];
        clay: PhysicalLaboratoryReportInterface['clay'];
        silt: PhysicalLaboratoryReportInterface['silt'];
    };
    plotData: {
        id: number;
        currentCulture: PlotInterface['currentCulture'];
        areaCondition: PlotInterface['areaCondition'];
        managementSystem: PlotInterface['managementSystem'];
        prntApplied: PlotInterface['prntApplied'];
        yieldExpect: PlotInterface['yieldExpect'];
        plantDensityHectare: PlotInterface['plantDensityHectare'];
        previousCulture: PlotInterface['previousCulture'];
        numberOfPlanting: PlotInterface['numberOfPlanting'];
    };
}


const soilAnalysisSchema = z.object({
    soilAnalysisId: z.number(),
    plotId: z.number(),
    chemicalLabReport: z.object({
        id: z.number(),
        phWater: z.number(),
        smp: z.number(),
        relationCmMg: z.number(),
        clay: z.number(),
        organicMatter: z.number(),
        pMgL: z.number(),
        kMgL: z.number(),
        ctcDm3: z.number()
    }),
    biologicalLabReport: z.object({
        id: z.number(),
        cbm: z.number(),
        betaGlucosidase: z.number(),
        airPhosphatase: z.number(),
        acidPhosphatase: z.number(),
        organicMatter: z.number()
    }),
    physicalLabReport: z.object({
        id: z.number(),
        sand: z.number(),
        clay: z.number(),
        silt: z.number()
    }),
    plotData: z.object({
        id: z.number(),
        currentCulture: z.string(),
        areaCondition: z.string(),
        managementSystem: z.string(),
        prntApplied: z.number(),
        yieldExpect: z.number(),
        plantDensityHectare: z.number(),
        previousCulture: z.string(),
        numberOfPlanting: z.number()
    })
});


// Fórmulas NPK comerciais
const NPK_FORMULAS = [
    [0, 0, 30], [0, 0, 60], [0, 13, 24], [0, 13, 42], [0, 14, 18], [0, 15, 30],
    [0, 16, 12], [0, 16, 24], [0, 18, 30], [0, 20, 15], [0, 20, 18], [0, 20, 20],
    [0, 20, 25], [0, 20, 26], [0, 20, 27], [0, 20, 30], [0, 23, 30], [0, 25, 20],
    [0, 25, 25], [0, 28, 18], [0, 28, 20], [0, 30, 10], [0, 30, 15], [0, 30, 20],
    [0, 52, 34], [1, 14, 14], [1, 0, 25], [2, 16, 8], [2, 20, 20], [2, 20, 25],
    [2, 20, 30], [2, 23, 23], [2, 25, 20], [2, 25, 25], [2, 28, 18], [2, 28, 20],
    [2, 30, 10], [2, 30, 15], [2, 30, 20], [3, 20, 20], [3, 20, 30], [3, 25, 25],
    [3, 30, 15], [4, 12, 12], [4, 14, 8], [4, 20, 20], [4, 21, 36], [4, 30, 10],
    [4, 30, 16], [5, 10, 15], [5, 10, 20], [5, 16, 24], [5, 20, 10], [5, 20, 12],
    [5, 20, 15], [5, 20, 20], [5, 20, 30], [5, 25, 15], [5, 25, 25], [5, 26, 30],
    [5, 30, 15], [5, 30, 20], [6, 12, 36], [6, 24, 12], [6, 30, 0], [7, 11, 9],
    [7, 15, 15], [7, 15, 30], [8, 14, 25], [8, 16, 16], [8, 16, 24], [8, 18, 18],
    [8, 18, 28], [8, 20, 20], [8, 20, 25], [8, 26, 16], [8, 28, 16], [8, 30, 10],
    [8, 30, 20], [8, 41, 12], [9, 9, 18], [9, 20, 30], [9, 24, 18], [9, 33, 12],
    [9, 39, 15], [10, 0, 18], [10, 10, 10], [10, 10, 20], [10, 13, 28], [10, 14, 10],
    [10, 14, 25], [10, 15, 20], [10, 18, 20], [10, 20, 10], [10, 24, 18], [10, 25, 25],
    [10, 26, 26], [10, 30, 20], [11, 7, 35], [12, 0, 12], [12, 15, 15], [12, 16, 30],
    [12, 18, 16], [12, 32, 18], [12, 61, 0], [13, 0, 9], [13, 11, 21], [13, 13, 13],
    [13, 14, 28], [13, 40, 13], [13, 44, 2], [14, 7, 28], [14, 14, 30], [14, 30, 0],
    [14, 37, 12], [15, 0, 15], [15, 0, 30], [15, 15, 15], [16, 16, 16], [18, 0, 27],
    [18, 18, 18], [19, 9, 19], [19, 12, 24], [20, 0, 15], [20, 0, 20], [20, 4, 18],
    [20, 5, 20], [20, 10, 10], [20, 30, 10], [20, 5, 20], [21, 1, 21], [21, 7, 14],
    [25, 0, 25], [29, 0, 22], [30, 0, 0], [30, 0, 20], [36, 0, 12]
];

// Tabela 5.2 - Quantidade de calcário necessário para elevar o pH
const TABLE_5_2: { [key: number]: { [key: number]: number } } = {
    4.4: {5.5: 15, 6: 21, 6.5: 29},
    4.5: {5.5: 12.5, 6: 17.3, 6.5: 24},
    4.6: {5.5: 10.9, 6: 15.1, 6.5: 20},
    4.7: {5.5: 9.6, 6: 13.3, 6.5: 17.5},
    4.8: {5.5: 8.5, 6: 11.9, 6.5: 15.7},
    4.9: {5.5: 7.7, 6: 10.7, 6.5: 14.2},
    5: {5.5: 6.6, 6: 9.9, 6.5: 13.3},
    5.1: {5.5: 6, 6: 9.1, 6.5: 12.3},
    5.2: {5.5: 5.3, 6: 8.3, 6.5: 11.3},
    5.3: {5.5: 4.8, 6: 7.5, 6.5: 10.4},
    5.4: {5.5: 4.2, 6: 6.8, 6.5: 9.5},
    5.5: {5.5: 3.7, 6: 6.1, 6.5: 8.6},
    5.6: {5.5: 3.2, 6: 5.4, 6.5: 7.8},
    5.7: {5.5: 2.8, 6: 4.8, 6.5: 7},
    5.8: {5.5: 2.3, 6: 4.2, 6.5: 6.3},
    5.9: {5.5: 2, 6: 3.7, 6.5: 5.6},
    6: {5.5: 1.6, 6: 3.2, 6.5: 4.9},
    6.1: {5.5: 1.3, 6: 2.7, 6.5: 4.3},
    6.2: {5.5: 1, 6: 2.2, 6.5: 3.7},
    6.3: {5.5: 0.8, 6: 1.8, 6.5: 3.1},
    6.4: {5.5: 0.6, 6: 1.4, 6.5: 2.6},
    6.5: {5.5: 0.4, 6: 1.1, 6.5: 2.1},
    6.6: {5.5: 0.2, 6: 0.8, 6.5: 1.6},
    6.7: {5.5: 0, 6: 0.5, 6.5: 1.2},
    6.8: {5.5: 0, 6: 0.3, 6.5: 0.8},
    6.9: {5.5: 0, 6: 0.2, 6.5: 0.5},
    7: {5.5: 0, 6: 0, 6.5: 0.2},
    7.1: {5.5: 0, 6: 0, 6.5: 0}
};

// Tabela 5.3 - Critérios para correção da acidez
const TABLE_5_3: { [key: string]: any } = {
    "in_all_cases": {
        "decision_making": { "ph": 5.5, "al": null },
        "ph_reference": 6,
        "aplication_mode": "incorporated"
    },
    "system_implementation": {
        "decision_making": { "ph": 5.5, "al": null },
        "ph_reference": 6,
        "aplication_mode": "incorporated"
    },
    "Consolidated_system_no_restriction": {
        "decision_making": { "ph": 5.5, "al": null },
        "ph_reference": 6,
        "aplication_mode": "shallow"
    },
    "Consolidated_system_with_restriction": {
        "decision_making": { "ph": 5.5, "al": 30 },
        "ph_reference": 6,
        "aplication_mode": "incorporated"
    }
};

// Classificadores de argila, matéria orgânica e CTC
const clayClassifier = (clay: number): number => {
    if (clay <= 20) return 4;
    else if (clay <= 40) return 3;
    else if (clay <= 60) return 2;
    else return 1;
};

const organicMatterClassifier = (organicMatter: number): CLASSIFIERS => {
    if (organicMatter <= 2.5) return CLASSIFIERS.LOW;
    else if (organicMatter <= 5) return CLASSIFIERS.MEDIUM;
    else return CLASSIFIERS.HIGH;
};

const ctcClassifier = (ctc: number): CLASSIFIERS => {
    if (ctc <= 7.5) return CLASSIFIERS.LOW;
    else if (ctc <= 15) return CLASSIFIERS.MEDIUM;
    else if (ctc <= 30) return CLASSIFIERS.HIGH;
    else return CLASSIFIERS.VERY_HIGH;
};

// Classificadores de fósforo por classe de argila
const phosphorClassifiers: { [key: number]: (phosphor: number) => CLASSIFIERS } = {
    1: (phosphor: number) => {
        if (phosphor <= 3) return CLASSIFIERS.VERY_LOW;
        else if (phosphor <= 6) return CLASSIFIERS.LOW;
        else if (phosphor <= 9) return CLASSIFIERS.MEDIUM;
        else if (phosphor <= 12) return CLASSIFIERS.HIGH;
        else return CLASSIFIERS.VERY_HIGH;
    },
    2: (phosphor: number) => {
        if (phosphor <= 4) return CLASSIFIERS.VERY_LOW;
        else if (phosphor <= 8) return CLASSIFIERS.LOW;
        else if (phosphor <= 12) return CLASSIFIERS.MEDIUM;
        else if (phosphor <= 24) return CLASSIFIERS.HIGH;
        else return CLASSIFIERS.VERY_HIGH;
    },
    3: (phosphor: number) => {
        if (phosphor <= 6) return CLASSIFIERS.VERY_LOW;
        else if (phosphor <= 12) return CLASSIFIERS.LOW;
        else if (phosphor <= 18) return CLASSIFIERS.MEDIUM;
        else if (phosphor <= 36) return CLASSIFIERS.HIGH;
        else return CLASSIFIERS.VERY_HIGH;
    },
    4: (phosphor: number) => {
        if (phosphor <= 10) return CLASSIFIERS.VERY_LOW;
        else if (phosphor <= 20) return CLASSIFIERS.LOW;
        else if (phosphor <= 30) return CLASSIFIERS.MEDIUM;
        else if (phosphor <= 60) return CLASSIFIERS.HIGH;
        else return CLASSIFIERS.VERY_HIGH;
    }
};

// Classificador de potássio baseado em CTC
const potassiumClassifier = (ctcDm3: number, potassium: number): CLASSIFIERS => {
    let thresholds: number[];
    
    if (ctcDm3 <= 7.5) {
        thresholds = [20, 40, 60, 120];
    } else if (ctcDm3 <= 15) {
        thresholds = [30, 60, 90, 180];
    } else if (ctcDm3 <= 30) {
        thresholds = [40, 80, 120, 240];
    } else {
        thresholds = [45, 90, 135, 270];
    }
    
    if (potassium <= thresholds[0]) return CLASSIFIERS.VERY_LOW;
    else if (potassium <= thresholds[1]) return CLASSIFIERS.LOW;
    else if (potassium <= thresholds[2]) return CLASSIFIERS.MEDIUM;
    else if (potassium <= thresholds[3]) return CLASSIFIERS.HIGH;
    else return CLASSIFIERS.VERY_HIGH;
};


// Funções de cálculo de calagem
const calculateLiming = (plot: SoilAnalysisData['plotData'], chemical: SoilAnalysisData['chemicalLabReport']) => {
    const areaCondition = plot.areaCondition || "in_all_cases";
    const phReference = TABLE_5_3[areaCondition]?.ph_reference || 6;
    const decisionMakingPh = TABLE_5_3[areaCondition]?.decision_making?.ph || 5.5;
    
    if (chemical.phWater > decisionMakingPh) {
        return {
            limestoneType: 'não aplica',
            totalLimeToApplyTnHac: 0,
            shouldApply: false
        };
    }
    
    const qtyLimingPrnt100 = TABLE_5_2[chemical.smp]?.[phReference] || 0;
    const totalLimeToApply = (qtyLimingPrnt100 * 100) / plot.prntApplied;
    const limestoneType = chemical.relationCmMg < 3 ? 'calcítico' : 'dolomítico';
    
    return {
        limestoneType: limestoneType,
        totalLimeToApplyTnHac: Math.round(totalLimeToApply * 100) / 100,
        shouldApply: true
    };
};

// Funções de cálculo de nitrogênio (simplificada para milho)
const calculateNitrogen = (plot: SoilAnalysisData['plotData'], chemical: SoilAnalysisData['chemicalLabReport']) => {
    if (plot.currentCulture !== 'corn') {
        return { totalBase: 0, totalCoverage: 0 };
    }
    
    // Cálculo simplificado baseado na matéria orgânica e expectativa de produção
    const baseNitrogen = plot.yieldExpect * 0.02; // 20g N por kg de expectativa
    
    let totalBase = 0;
    let totalCoverage = 0;
    
    if (plot.managementSystem === 'conventional') {
        totalBase = Math.min(30, baseNitrogen * 0.3);
        totalCoverage = baseNitrogen - totalBase;
    } else if (plot.managementSystem === 'no-till') {
        totalBase = Math.min(40, baseNitrogen * 0.4);
        totalCoverage = baseNitrogen - totalBase;
    }
    
    return { totalBase: totalBase, totalCoverage: totalCoverage };
};

// Funções de cálculo de fósforo e potássio (simplificadas)
const calculatePhosphor = (plot: SoilAnalysisData['plotData'], chemical: SoilAnalysisData['chemicalLabReport'], clayClass: number, phosphorClass: CLASSIFIERS) => {
    // Tabela simplificada de recomendação de P2O5
    const phosphorRecommendation: { [key: string]: number } = {
        [CLASSIFIERS.VERY_LOW]: plot.yieldExpect * 0.08,
        [CLASSIFIERS.LOW]: plot.yieldExpect * 0.06,
        [CLASSIFIERS.MEDIUM]: plot.yieldExpect * 0.04,
        [CLASSIFIERS.HIGH]: plot.yieldExpect * 0.02,
        [CLASSIFIERS.VERY_HIGH]: 0
    };
    
    return phosphorRecommendation[phosphorClass] || 0;
};

    const calculatePotassium = (plot: SoilAnalysisData['plotData'], potassiumClass: CLASSIFIERS) => {
    // Tabela simplificada de recomendação de K2O
    const potassiumRecommendation: { [key: string]: number } = {
        [CLASSIFIERS.VERY_LOW]: plot.yieldExpect * 0.06,
        [CLASSIFIERS.LOW]: plot.yieldExpect * 0.04,
        [CLASSIFIERS.MEDIUM]: plot.yieldExpect * 0.03,
        [CLASSIFIERS.HIGH]: plot.yieldExpect * 0.01,
        [CLASSIFIERS.VERY_HIGH]: 0
    };
    
    return potassiumRecommendation[potassiumClass] || 0;
};

// Função para encontrar fórmula NPK mais adequada
const findBestNPKFormula = (nBase: number, p: number, k: number) => {
    if (nBase === 0) return [0, 0, 0];
    
    const nProportion = 1;
    const pProportion = p / nBase;
    const kProportion = k / nBase;
    
    let bestFormula = [0, 0, 0];
    let bestScore = Infinity;
    
    for (const formula of NPK_FORMULAS) {
        if (formula[0] === 0) continue;
        
        const formulaNProp = 1;
        const formulaPProp = formula[1] / formula[0];
        const formulaKProp = formula[2] / formula[0];
        
        const score = Math.abs(formulaPProp - pProportion) + Math.abs(formulaKProp - kProportion);
        
        if (score < bestScore) {
            bestScore = score;
            bestFormula = formula;
        }
    }
    
    return bestFormula;
};

// Função para calcular IQS
const calculateIQS = (biological: SoilAnalysisData['biologicalLabReport']) => {
    const classifyIQSPart = (value: number, min: number, max: number): SoilQualityClasses => {
        if (value < min) return SoilQualityClasses.LOW;
        else if (value <= max) return SoilQualityClasses.MEDIUM;
        else return SoilQualityClasses.HIGH;
    };
    
    const biomassCarbon = {
        value: biological.cbm,
        soilClass: classifyIQSPart(biological.cbm, 153, 324)
    };
    
    const betaGlucosidase = {
        value: biological.betaGlucosidase,
        soilClass: classifyIQSPart(biological.betaGlucosidase, 37, 115)
    };
    
    const ariphosphatase = {
        value: biological.airPhosphatase,
        soilClass: classifyIQSPart(biological.airPhosphatase, 31, 70)
    };
    
    const acidPhosphatase = {
        value: biological.acidPhosphatase,
        soilClass: classifyIQSPart(biological.acidPhosphatase, 264, 494)
    };
    
    const organicMatter = {
        value: biological.organicMatter,
        soilClass: classifyIQSPart(biological.organicMatter, 2.5, 5)
    };
    
    // Cálculo do IQS final
    const iqsBrute = (biological.cbm + biological.betaGlucosidase + biological.airPhosphatase + 
                     biological.acidPhosphatase + biological.organicMatter) / (50 + 10 + 10 + 10 + 20);
    
    const iqsValue = Math.round(((iqsBrute - 0) / (15 - 0)) * 100) / 100;
    
    let iqsClass: SoilQualityClasses;
    if (iqsValue < 0.2) iqsClass = SoilQualityClasses.VERY_LOW;
    else if (iqsValue < 0.4) iqsClass = SoilQualityClasses.LOW;
    else if (iqsValue < 0.6) iqsClass = SoilQualityClasses.MEDIUM;
    else if (iqsValue < 0.8) iqsClass = SoilQualityClasses.HIGH;
    else iqsClass = SoilQualityClasses.VERY_HIGH;
    
    return {
        biomassCarbon: biomassCarbon,
        betaGlucosidase: betaGlucosidase,
        airPhosphatase: ariphosphatase,
        acidPhosphatase: acidPhosphatase,
        organicMatter: organicMatter,
        iqs: { value: iqsValue, soilClass: iqsClass }
    };
};

// Função principal de geração de recomendação
const generateRecommendation = (analysisData: SoilAnalysisData): RecommendationAttributes => {
    const { chemicalLabReport, biologicalLabReport, physicalLabReport, plotData } = analysisData;
    
    // Classificações químicas
    const clayClass = clayClassifier(chemicalLabReport.clay);
    const organicMatterClass = organicMatterClassifier(chemicalLabReport.organicMatter);
    const ctcClass = ctcClassifier(chemicalLabReport.ctcDm3);
    const phosphorClass = phosphorClassifiers[clayClass](chemicalLabReport.pMgL);
    const potassiumClass = potassiumClassifier(chemicalLabReport.ctcDm3, chemicalLabReport.kMgL);
    
    // Cálculos de recomendação
    const liming = calculateLiming(plotData, chemicalLabReport);
    const nitrogen = calculateNitrogen(plotData, chemicalLabReport);
    const phosphor = calculatePhosphor(plotData, chemicalLabReport, clayClass, phosphorClass);
    const potassium = calculatePotassium(plotData, potassiumClass);
    
    // Fórmula NPK recomendada
    const recommendedFormula = findBestNPKFormula(nitrogen.totalBase!, phosphor, potassium);
    const totalFertilizerKgHa = nitrogen.totalBase! > 0 ? Math.trunc((nitrogen.totalBase! * 100) / recommendedFormula[0]) : 0;
    
    const result: Partial<RecommendationAttributes> = {
        chemicalInterpretation: {
            clayClass: clayClass,
            organicMatterClass: organicMatterClass,
            ctcClass: ctcClass,
            phosphorClass: phosphorClass,
            potassiumClass: potassiumClass
        },
        limingInterpretation: liming,
        npk: {
            nitrogen,
            phosphor,
            potassium,
            recommendedFormula: recommendedFormula,
            totalFertilizerKgHa: totalFertilizerKgHa
        },
        soilAnalysisId: analysisData.soilAnalysisId,
        plotId: analysisData.plotData.id
    };
    
    // Adicionar IQS se dados biológicos estiverem disponíveis
    if (biologicalLabReport) {
        result.iqs = calculateIQS(biologicalLabReport);
    }
    
    // Adicionar classificação de textura se dados físicos estiverem disponíveis
    if (physicalLabReport) {
        result.soilTexture = {
            sand: physicalLabReport.sand,
            clay: physicalLabReport.clay,
            silt: physicalLabReport.silt,
            textureClass: 'Franco',
            generalName: 'Solo Franco'
        };
    }
    
    return result as RecommendationAttributes;
};

const create = async (analysisData: SoilAnalysisData) => {
    try {
        const parsedData = soilAnalysisSchema.parse(analysisData);
        const recommendation = generateRecommendation(parsedData);

        await Recommendation.create(recommendation);

        return { success: true, data: recommendation };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export type RecommendationQuery = {
    id?: number;
}

const getRecommendationSchema = z.object({
    id: z.number().refine((val) => !isNaN(Number(val)), {
        message: "O ID deve ser numérico",
    }).optional()
});

const get = async (query: RecommendationQuery) => {
    try {
        const parsedQuery = getRecommendationSchema.parse(query);
        const recommendation = await Recommendation.findOne({ where: parsedQuery, include: [SoilAnalysis, Plot] });
        if (!recommendation) {
            return { success: false, error: 'Recomendação não encontrada' };
        }
        return { success: true, data: recommendation };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const getAll = async (query: RecommendationQuery) => {
    try {
        getRecommendationSchema.parse(query);
        const recommendations = await Recommendation.findAll({ where: query, include: [SoilAnalysis, Plot] });
        return { success: true, data: recommendations };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const update = async (id: number, analysisData: SoilAnalysisData) => {
    try {
        const recommendation = await Recommendation.findByPk(id);
        if (!recommendation) {
            return { success: false, error: 'Recomendação não encontrada' };
        }
        const parsedData = soilAnalysisSchema.parse(analysisData);
        const newRecommendation = generateRecommendation(parsedData);
        await recommendation.update(newRecommendation);
        return { success: true, message: 'Recomendação atualizada com sucesso' };
    } catch (error) {
        console.log(error);
        if (error instanceof z.ZodError) {
            return { success: false, error: error.errors };
        }
        return { success: false, error: 'Erro interno do servidor' };
    }
};

const remove = async (id: number) => {
    try {
        const recommendation = await Recommendation.findByPk(id);
        if (!recommendation) {
            return { success: false, error: 'Recomendação não encontrada' };
        }
        await recommendation.destroy();
        return { success: true, message: 'Recomendação deletada com sucesso' };
    } catch (error) {
        console.log(error);
        return { success: false, error: 'Erro interno do servidor' };
    }
};

export const recommendationServices = {
    create,
    get,
    getAll,
    update,
    remove
};

export {
    create,
    get,
    getAll,
    update,
    remove
};