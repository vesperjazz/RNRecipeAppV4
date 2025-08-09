/**
 * API service for Recipe App
 */

export interface RecipeIngredient {
  id: string;
  name: string;
  quantity: string;
  unit: string;
}

export interface RecipeStep {
  id: string;
  step_number: number;
  instruction_text: string;
}

export interface Recipe {
  id: string;
  title: string;
  description: string;
  category: string;
  photo_url: string;
  ingredients: RecipeIngredient[];
  steps: RecipeStep[];
  is_favorite: boolean;
  created_at: string;
}

export interface RecipeListResponse {
  recipes: Recipe[];
  total: number;
  page: number;
  limit: number;
}

export class RecipeService {
  private static instance: RecipeService;
  
  private constructor() {}
  
  public static getInstance(): RecipeService {
    if (!RecipeService.instance) {
      RecipeService.instance = new RecipeService();
    }
    return RecipeService.instance;
  }
  
  async getRecipes(category?: string | null, search?: string, page: number = 1, limit: number = 10): Promise<RecipeListResponse> {
    // Mock data for development - expanded for infinite scroll testing
    const allMockRecipes: Recipe[] = [
      {
        id: '1',
        title: 'Spaghetti Carbonara',
        description: 'A classic Italian pasta dish with eggs, cheese, and pancetta',
        category: 'Italian',
        photo_url: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=400',
        ingredients: [
          { id: '1', name: 'Spaghetti', quantity: '400', unit: 'g' },
          { id: '2', name: 'Eggs', quantity: '4', unit: 'large' },
          { id: '3', name: 'Pancetta', quantity: '150', unit: 'g' },
          { id: '4', name: 'Parmesan cheese', quantity: '100', unit: 'g' },
        ],
        steps: [
          { id: '1', step_number: 1, instruction_text: 'Cook spaghetti in salted water until al dente' },
          { id: '2', step_number: 2, instruction_text: 'Fry pancetta until crispy' },
          { id: '3', step_number: 3, instruction_text: 'Mix eggs and cheese in a bowl' },
          { id: '4', step_number: 4, instruction_text: 'Combine pasta with egg mixture and pancetta' },
        ],
        is_favorite: true,
        created_at: '2024-01-15T10:30:00Z',
      },
      {
        id: '2',
        title: 'Chicken Tikka Masala',
        description: 'Creamy and flavorful Indian curry with tender chicken',
        category: 'Indian',
        photo_url: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=400',
        ingredients: [
          { id: '5', name: 'Chicken breast', quantity: '500', unit: 'g' },
          { id: '6', name: 'Yogurt', quantity: '200', unit: 'ml' },
          { id: '7', name: 'Tomato sauce', quantity: '400', unit: 'ml' },
          { id: '8', name: 'Heavy cream', quantity: '200', unit: 'ml' },
        ],
        steps: [
          { id: '5', step_number: 1, instruction_text: 'Marinate chicken in yogurt and spices' },
          { id: '6', step_number: 2, instruction_text: 'Grill chicken until charred' },
          { id: '7', step_number: 3, instruction_text: 'Simmer in tomato sauce and cream' },
          { id: '8', step_number: 4, instruction_text: 'Serve with rice and naan bread' },
        ],
        is_favorite: false,
        created_at: '2024-01-10T14:20:00Z',
      },
      {
        id: '3',
        title: 'Caesar Salad',
        description: 'Fresh romaine lettuce with classic Caesar dressing',
        category: 'Salad',
        photo_url: 'https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400',
        ingredients: [
          { id: '9', name: 'Romaine lettuce', quantity: '2', unit: 'heads' },
          { id: '10', name: 'Parmesan cheese', quantity: '50', unit: 'g' },
          { id: '11', name: 'Croutons', quantity: '100', unit: 'g' },
          { id: '12', name: 'Anchovies', quantity: '6', unit: 'fillets' },
        ],
        steps: [
          { id: '9', step_number: 1, instruction_text: 'Wash and chop romaine lettuce' },
          { id: '10', step_number: 2, instruction_text: 'Make Caesar dressing with anchovies and garlic' },
          { id: '11', step_number: 3, instruction_text: 'Toss lettuce with dressing' },
          { id: '12', step_number: 4, instruction_text: 'Top with parmesan and croutons' },
        ],
        is_favorite: true,
        created_at: '2024-01-08T12:15:00Z',
      },
      {
        id: '4',
        title: 'Beef Tacos',
        description: 'Authentic Mexican tacos with seasoned ground beef and fresh toppings',
        category: 'Mexican',
        photo_url: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400',
        ingredients: [
          { id: '13', name: 'Ground beef', quantity: '500', unit: 'g' },
          { id: '14', name: 'Taco shells', quantity: '12', unit: 'pieces' },
          { id: '15', name: 'Lettuce', quantity: '1', unit: 'head' },
          { id: '16', name: 'Tomatoes', quantity: '3', unit: 'medium' },
        ],
        steps: [
          { id: '13', step_number: 1, instruction_text: 'Brown ground beef with taco seasoning' },
          { id: '14', step_number: 2, instruction_text: 'Warm taco shells in oven' },
          { id: '15', step_number: 3, instruction_text: 'Chop lettuce and tomatoes' },
          { id: '16', step_number: 4, instruction_text: 'Assemble tacos with beef and toppings' },
        ],
        is_favorite: false,
        created_at: '2024-01-05T18:30:00Z',
      },
      {
        id: '5',
        title: 'Chocolate Chip Cookies',
        description: 'Classic homemade chocolate chip cookies with crispy edges and chewy centers',
        category: 'Dessert',
        photo_url: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400',
        ingredients: [
          { id: '17', name: 'All-purpose flour', quantity: '2.5', unit: 'cups' },
          { id: '18', name: 'Butter', quantity: '1', unit: 'cup' },
          { id: '19', name: 'Chocolate chips', quantity: '2', unit: 'cups' },
          { id: '20', name: 'Brown sugar', quantity: '1', unit: 'cup' },
        ],
        steps: [
          { id: '17', step_number: 1, instruction_text: 'Cream butter and sugars together' },
          { id: '18', step_number: 2, instruction_text: 'Mix in eggs and vanilla' },
          { id: '19', step_number: 3, instruction_text: 'Add flour and chocolate chips' },
          { id: '20', step_number: 4, instruction_text: 'Bake at 375°F for 10-12 minutes' },
        ],
        is_favorite: true,
        created_at: '2024-01-03T20:15:00Z',
      },
      {
        id: '6',
        title: 'Grilled Salmon',
        description: 'Perfectly grilled salmon fillet with lemon and herbs',
        category: 'Seafood',
        photo_url: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400',
        ingredients: [
          { id: '21', name: 'Salmon fillet', quantity: '600', unit: 'g' },
          { id: '22', name: 'Lemon', quantity: '2', unit: 'pieces' },
          { id: '23', name: 'Fresh dill', quantity: '1/4', unit: 'cup' },
          { id: '24', name: 'Olive oil', quantity: '2', unit: 'tbsp' },
        ],
        steps: [
          { id: '21', step_number: 1, instruction_text: 'Season salmon with salt and pepper' },
          { id: '22', step_number: 2, instruction_text: 'Brush with olive oil and lemon juice' },
          { id: '23', step_number: 3, instruction_text: 'Grill for 4-5 minutes per side' },
          { id: '24', step_number: 4, instruction_text: 'Garnish with fresh dill and lemon' },
        ],
        is_favorite: false,
        created_at: '2024-01-01T12:00:00Z',
      },
      {
        id: '7',
        title: 'Vegetable Stir Fry',
        description: 'Quick and healthy vegetable stir fry with soy sauce and ginger',
        category: 'Asian',
        photo_url: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400',
        ingredients: [
          { id: '25', name: 'Broccoli', quantity: '2', unit: 'cups' },
          { id: '26', name: 'Carrots', quantity: '3', unit: 'medium' },
          { id: '27', name: 'Soy sauce', quantity: '3', unit: 'tbsp' },
          { id: '28', name: 'Ginger', quantity: '1', unit: 'tbsp' },
        ],
        steps: [
          { id: '25', step_number: 1, instruction_text: 'Chop all vegetables into bite-sized pieces' },
          { id: '26', step_number: 2, instruction_text: 'Heat oil in wok over high heat' },
          { id: '27', step_number: 3, instruction_text: 'Stir fry vegetables for 5-7 minutes' },
          { id: '28', step_number: 4, instruction_text: 'Add soy sauce and ginger, cook for 1 minute' },
        ],
        is_favorite: true,
        created_at: '2023-12-30T19:45:00Z',
      },
      {
        id: '8',
        title: 'Margherita Pizza',
        description: 'Traditional Italian pizza with tomato sauce, mozzarella, and basil',
        category: 'Italian',
        photo_url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400',
        ingredients: [
          { id: '29', name: 'Pizza dough', quantity: '1', unit: 'ball' },
          { id: '30', name: 'Tomato sauce', quantity: '1/2', unit: 'cup' },
          { id: '31', name: 'Mozzarella', quantity: '200', unit: 'g' },
          { id: '32', name: 'Fresh basil', quantity: '1/4', unit: 'cup' },
        ],
        steps: [
          { id: '29', step_number: 1, instruction_text: 'Roll out pizza dough on floured surface' },
          { id: '30', step_number: 2, instruction_text: 'Spread tomato sauce evenly' },
          { id: '31', step_number: 3, instruction_text: 'Add mozzarella and bake at 450°F' },
          { id: '32', step_number: 4, instruction_text: 'Top with fresh basil before serving' },
        ],
        is_favorite: false,
        created_at: '2023-12-28T21:20:00Z',
      },
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    // Filter by category if provided
    let filteredRecipes = allMockRecipes;
    if (category) {
      filteredRecipes = filteredRecipes.filter(recipe => 
        recipe.category.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by search term if provided
    if (search) {
      filteredRecipes = filteredRecipes.filter(recipe =>
        recipe.title.toLowerCase().includes(search.toLowerCase()) ||
        recipe.description.toLowerCase().includes(search.toLowerCase())
      );
    }

    // Calculate pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedRecipes = filteredRecipes.slice(startIndex, endIndex);

    return {
      recipes: paginatedRecipes,
      total: filteredRecipes.length,
      page: page,
      limit: limit,
    };
  }
  
  async getRecipeById(id: string): Promise<Recipe | null> {
    // Mock data for development
    const mockRecipes: Recipe[] = [
      {
        id: '1',
        title: 'Spaghetti Carbonara',
        description: 'A classic Italian pasta dish with eggs, cheese, and pancetta',
        category: 'Italian',
        photo_url: 'https://images.unsplash.com/photo-1588013273468-315fd88ea34c?w=400',
        ingredients: [
          { id: '1', name: 'Spaghetti', quantity: '400', unit: 'g' },
          { id: '2', name: 'Eggs', quantity: '4', unit: 'large' },
          { id: '3', name: 'Pancetta', quantity: '150', unit: 'g' },
          { id: '4', name: 'Parmesan cheese', quantity: '100', unit: 'g' },
        ],
        steps: [
          { id: '1', step_number: 1, instruction_text: 'Cook spaghetti in salted water until al dente' },
          { id: '2', step_number: 2, instruction_text: 'Fry pancetta until crispy' },
          { id: '3', step_number: 3, instruction_text: 'Mix eggs and cheese in a bowl' },
          { id: '4', step_number: 4, instruction_text: 'Combine pasta with egg mixture and pancetta' },
        ],
        is_favorite: true,
        created_at: '2024-01-15T10:30:00Z',
      },
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300));

    return mockRecipes.find(recipe => recipe.id === id) || null;
  }
  
  async createRecipe(recipeData: Omit<Recipe, 'id' | 'created_at' | 'is_favorite'>): Promise<Recipe> {
    // Mock implementation for development
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const newRecipe: Recipe = {
      ...recipeData,
      id: Math.random().toString(36).substr(2, 9),
      created_at: new Date().toISOString(),
      is_favorite: false,
    };
    
    return newRecipe;
  }
  
  async updateRecipe(id: string, recipeData: Partial<Omit<Recipe, 'id' | 'created_at' | 'is_favorite'>>): Promise<Recipe> {
    // Mock implementation for development
    await new Promise(resolve => setTimeout(resolve, 500));
    
    const existingRecipe = await this.getRecipeById(id);
    if (!existingRecipe) {
      throw new Error('Recipe not found');
    }
    
    const updatedRecipe: Recipe = {
      ...existingRecipe,
      ...recipeData,
    };
    
    return updatedRecipe;
  }
}

export const recipeService = RecipeService.getInstance(); 