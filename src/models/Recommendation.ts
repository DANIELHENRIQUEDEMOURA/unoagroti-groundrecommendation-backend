import {database}  from "../config/database.js";
import { Model, DataTypes, Optional } from "sequelize";
import { Plot } from "./Plot.js";
import { SoilAnalysis } from "./SoilAnalysis.js";
import { User } from "./User.js";

export enum CLASSIFIERS {
    VERY_LOW = 'very_low',
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    VERY_HIGH = 'very_high'
}

// Tipos de qualidade do solo
export enum SoilQualityClasses {
    VERY_LOW = 'very_low',
    LOW = 'low',
    MEDIUM = 'medium',
    HIGH = 'high',
    VERY_HIGH = 'very_high'
}

export interface RecommendationAttributes {
    id: number;
    chemicalInterpretation: {
        clayClass: number;
        organicMatterClass: CLASSIFIERS;
        ctcClass: CLASSIFIERS;
        phosphorClass: CLASSIFIERS;
        potassiumClass: CLASSIFIERS;
    };
    limingInterpretation: {
        limestoneType: string;
        totalLimeToApplyTnHac: number;
        shouldApply: boolean;
    };
    npk: {
        nitrogen: {
            totalBase: number;
            totalCoverage: number;
        };
        phosphor: number;
        potassium: number;
        recommendedFormula: number[];
        totalFertilizerKgHa: number;
    };
    iqs?: {
        biomassCarbon: { value: number; soilClass: SoilQualityClasses };
        betaGlucosidase: { value: number; soilClass: SoilQualityClasses };
        airPhosphatase: { value: number; soilClass: SoilQualityClasses };
        acidPhosphatase: { value: number; soilClass: SoilQualityClasses };
        organicMatter: { value: number; soilClass: SoilQualityClasses };
        iqs: { value: number; soilClass: SoilQualityClasses };
    };
    soilTexture?: {
        sand: number;
        clay: number;
        silt: number;
        textureClass: string;
        generalName: string;
    };
    soilAnalysisId: number;
    plotId: number;
}

interface RecommendationCreationAttributes extends Optional<RecommendationAttributes, 'id'> {}

class Recommendation extends Model<RecommendationAttributes, RecommendationCreationAttributes> implements RecommendationAttributes {
    public id!: number;
    public chemicalInterpretation!: RecommendationAttributes['chemicalInterpretation'];
    public limingInterpretation!: RecommendationAttributes['limingInterpretation'];
    public npk!: RecommendationAttributes['npk'];
    public iqs!: RecommendationAttributes['iqs'];
    public soilTexture!: RecommendationAttributes['soilTexture'];
    public soilAnalysisId!: RecommendationAttributes['soilAnalysisId'];
    public plotId!: RecommendationAttributes['plotId'];
}

Recommendation.init(
  {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
        allowNull: false,
    },
    chemicalInterpretation: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    limingInterpretation: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    npk: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    iqs: {
        type: DataTypes.JSON,
        allowNull: true,
    },
    soilTexture: {
        type: DataTypes.JSON,
        allowNull: false,
    },
    soilAnalysisId: {
        field: 'soil_analysis_id',
        type: DataTypes.INTEGER,    
        allowNull: false,
    },
    plotId: {
        field: 'plot_id',
        type: DataTypes.INTEGER,
        allowNull: false,
    },
  },
  {
    freezeTableName: true,
    timestamps: true,
    createdAt: 'created_at',
    updatedAt: 'updated_at',
    tableName: 'recommendation',
    sequelize: database,
  }
);

Recommendation.belongsTo(SoilAnalysis, { foreignKey: 'soil_analysis_id' });
SoilAnalysis.hasMany(Recommendation, { foreignKey: 'soil_analysis_id' });
Recommendation.belongsTo(Plot, { foreignKey: 'plot_id' });
Plot.hasMany(Recommendation, { foreignKey: 'plot_id' });

export { Recommendation };
