export interface Hero {
    id: number;
    nome: string;
    poder: string;
    universo: string;
    ativo: boolean;
}

export interface CreateHeroDTO {
    nome: string;
    poder: string;
    universo?: string;
    ativo?: boolean;
  }
  
  export interface UpdateHeroDTO {
    nome: string;
    poder: string;
    universo?: string;
    ativo?: boolean;
  }
  
  export interface PatchHeroDTO {
    nome?: string;
    poder?: string;
    universo?: string;
    ativo?: boolean;
  }
