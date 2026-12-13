


export type Role = 'USER' | 'ADMIN' ;


         
export type userType={
     id:string;
     name:string;
     password:string;
     email:string;
     role: Role;
}

export type recipeType={
           id:string;
           title:string;
           slug :string;
           categoryId :string;
           imageUrl :string;
           instructionContent:string;
           ingredientList :string;
           equipment:string;
           prepTime : number;
           cookTime :string ;
           totalTime :string;
           yield   : string;
           isActive : boolean;
           
        }                                                                    
export type categoryType={
       id:string;
       name:string;
       imageUrl:string;
       slug:string;
       isAvailable:boolean;
     }    
     
    
export type favouriteType={
     userId:string;
     recipeId:string;
}






