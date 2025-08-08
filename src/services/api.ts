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
  
  async getRecipes(category?: string | null, search?: string): Promise<RecipeListResponse> {
    // Mock data for development
    const mockRecipes: Recipe[] = [
      {
        id: '1',
        title: 'Spaghetti Carbonara',
        description: 'A classic Italian pasta dish with eggs, cheese, and pancetta',
        category: 'Italian',
        photo_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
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
    ];

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 500));

    // Filter by category if provided
    let filteredRecipes = mockRecipes;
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

    return {
      recipes: filteredRecipes,
      total: filteredRecipes.length,
      page: 1,
      limit: 10,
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
        photo_url: 'https://images.unsplash.com/photo-1621996346565-e3dbc353d2e5?w=400',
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
}

export const recipeService = RecipeService.getInstance(); 