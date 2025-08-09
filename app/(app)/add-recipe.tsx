import { Ionicons } from '@expo/vector-icons';
import { yupResolver } from '@hookform/resolvers/yup';
import * as ImagePicker from 'expo-image-picker';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Controller, useForm } from 'react-hook-form';
import {
    Alert,
    Image,
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import * as yup from 'yup';
import { Button } from '../../src/components/Button';
import { TextInput } from '../../src/components/TextInput';
import { useTheme } from '../../src/contexts/ThemeContext';
import { RecipeIngredient, recipeService, RecipeStep } from '../../src/services/api';

const recipeSchema = yup.object({
  title: yup.string().required('Title is required').min(3, 'Title must be at least 3 characters'),
  description: yup.string().required('Description is required').min(10, 'Description must be at least 10 characters'),
  category: yup.string().required('Category is required'),
});

type RecipeFormData = {
  title: string;
  description: string;
  category: string;
};

const categories = [
  'Italian', 'Mexican', 'Asian', 'Indian', 'Mediterranean', 
  'American', 'French', 'Thai', 'Japanese', 'Greek', 'Salad', 'Dessert'
];

export default function AddRecipeScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { colors } = useTheme();
  const [isLoading, setIsLoading] = useState(false);
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [ingredients, setIngredients] = useState<RecipeIngredient[]>([]);
  const [steps, setSteps] = useState<RecipeStep[]>([]);
  const [isEditMode, setIsEditMode] = useState(false);

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<RecipeFormData>({
    resolver: yupResolver(recipeSchema),
    defaultValues: {
      title: '',
      description: '',
      category: '',
    },
  });

  useEffect(() => {
    if (id) {
      setIsEditMode(true);
      loadRecipe();
    }
  }, [id]);

  const loadRecipe = async () => {
    try {
      const recipe = await recipeService.getRecipeById(id!);
      if (recipe) {
        reset({
          title: recipe.title,
          description: recipe.description,
          category: recipe.category,
        });
        setImageUri(recipe.photo_url);
        setIngredients(recipe.ingredients);
        setSteps(recipe.steps);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to load recipe');
    }
  };

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Please grant permission to access your photo library');
      return;
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [16, 9],
      quality: 0.8,
    });

    if (!result.canceled && result.assets[0]) {
      setImageUri(result.assets[0].uri);
    }
  };

  const addIngredient = () => {
    const newIngredient: RecipeIngredient = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      quantity: '',
      unit: '',
    };
    setIngredients([...ingredients, newIngredient]);
  };

  const updateIngredient = (index: number, field: keyof RecipeIngredient, value: string) => {
    const updatedIngredients = [...ingredients];
    updatedIngredients[index] = { ...updatedIngredients[index], [field]: value };
    setIngredients(updatedIngredients);
  };

  const removeIngredient = (index: number) => {
    setIngredients(ingredients.filter((_, i) => i !== index));
  };

  const addStep = () => {
    const newStep: RecipeStep = {
      id: Math.random().toString(36).substr(2, 9),
      step_number: steps.length + 1,
      instruction_text: '',
    };
    setSteps([...steps, newStep]);
  };

  const updateStep = (index: number, value: string) => {
    const updatedSteps = [...steps];
    updatedSteps[index] = { ...updatedSteps[index], instruction_text: value };
    setSteps(updatedSteps);
  };

  const removeStep = (index: number) => {
    const updatedSteps = steps.filter((_, i) => i !== index);
    // Reorder step numbers
    updatedSteps.forEach((step, i) => {
      step.step_number = i + 1;
    });
    setSteps(updatedSteps);
  };

  const onSubmit = async (data: RecipeFormData) => {
    if (ingredients.length === 0) {
      Alert.alert('Validation Error', 'Please add at least one ingredient');
      return;
    }

    if (steps.length === 0) {
      Alert.alert('Validation Error', 'Please add at least one step');
      return;
    }

    if (!imageUri) {
      Alert.alert('Validation Error', 'Please select an image for your recipe');
      return;
    }

    // Validate ingredients and steps
    const hasEmptyIngredients = ingredients.some(ing => !ing.name || !ing.quantity || !ing.unit);
    if (hasEmptyIngredients) {
      Alert.alert('Validation Error', 'Please fill in all ingredient fields');
      return;
    }

    const hasEmptySteps = steps.some(step => !step.instruction_text.trim());
    if (hasEmptySteps) {
      Alert.alert('Validation Error', 'Please fill in all step instructions');
      return;
    }

    setIsLoading(true);

    try {
      const recipeData = {
        title: data.title,
        description: data.description,
        category: data.category,
        photo_url: imageUri,
        ingredients: ingredients.map((ing, index) => ({
          ...ing,
          id: ing.id || Math.random().toString(36).substr(2, 9),
        })),
        steps: steps.map((step, index) => ({
          ...step,
          id: step.id || Math.random().toString(36).substr(2, 9),
          step_number: index + 1,
        })),
      };

      if (isEditMode && id) {
        await recipeService.updateRecipe(id, recipeData);
        Alert.alert('Success', 'Recipe updated successfully', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      } else {
        await recipeService.createRecipe(recipeData);
        Alert.alert('Success', 'Recipe created successfully', [
          { text: 'OK', onPress: () => router.back() }
        ]);
      }
    } catch (error) {
      Alert.alert('Error', 'Failed to save recipe. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: colors.background,
    },
    scrollView: {
      flex: 1,
    },
    content: {
      padding: 20,
    },
    header: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: 20,
    },
    title: {
      fontSize: 24,
      fontWeight: 'bold',
      color: colors.text,
    },
    imageSection: {
      marginBottom: 24,
    },
    imageContainer: {
      width: '100%',
      height: 200,
      borderRadius: 12,
      backgroundColor: colors.inputBackground,
      borderWidth: 2,
      borderColor: colors.border,
      borderStyle: 'dashed',
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: 12,
    },
    image: {
      width: '100%',
      height: '100%',
      borderRadius: 12,
    },
    imagePlaceholder: {
      alignItems: 'center',
    },
    imagePlaceholderText: {
      fontSize: 16,
      color: colors.textSecondary,
      marginTop: 8,
    },
    sectionTitle: {
      fontSize: 18,
      fontWeight: '600',
      color: colors.text,
      marginBottom: 16,
    },
    categoryContainer: {
      marginBottom: 24,
    },
    categoryGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      gap: 8,
    },
    categoryChip: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 20,
      borderWidth: 1,
      borderColor: colors.border,
      backgroundColor: colors.inputBackground,
    },
    categoryChipSelected: {
      backgroundColor: colors.primary,
      borderColor: colors.primary,
    },
    categoryChipText: {
      fontSize: 14,
      color: colors.text,
    },
    categoryChipTextSelected: {
      color: colors.onPrimary,
    },
    ingredientItem: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 12,
      gap: 8,
    },
    ingredientInput: {
      flex: 1,
    },
    quantityInput: {
      width: 80,
    },
    unitInput: {
      width: 100,
    },
    removeButton: {
      padding: 8,
    },
    stepItem: {
      marginBottom: 16,
    },
    stepHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      marginBottom: 8,
    },
    stepNumber: {
      width: 30,
      height: 30,
      borderRadius: 15,
      backgroundColor: colors.primary,
      alignItems: 'center',
      justifyContent: 'center',
      marginRight: 12,
    },
    stepNumberText: {
      color: colors.onPrimary,
      fontSize: 14,
      fontWeight: '600',
    },
    stepInput: {
      flex: 1,
    },
    addButton: {
      marginTop: 8,
    },
    submitButton: {
      marginTop: 32,
      marginBottom: 20,
    },
  });

  return (
    <KeyboardAvoidingView 
      style={styles.container} 
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.header}>
          <Text style={styles.title}>
            {isEditMode ? 'Edit Recipe' : 'Add New Recipe'}
          </Text>
        </View>

        {/* Image Section */}
        <View style={styles.imageSection}>
          <Text style={styles.sectionTitle}>Recipe Image</Text>
          <TouchableOpacity style={styles.imageContainer} onPress={pickImage}>
            {imageUri ? (
              <Image source={{ uri: imageUri }} style={styles.image} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Ionicons name="camera" size={48} color={colors.textSecondary} />
                <Text style={styles.imagePlaceholderText}>Tap to add image</Text>
              </View>
            )}
          </TouchableOpacity>
        </View>

        {/* Basic Info Section */}
        <Controller
          control={control}
          name="title"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Recipe Title"
              placeholder="Enter recipe title"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.title?.message}
            />
          )}
        />

        <Controller
          control={control}
          name="description"
          render={({ field: { onChange, onBlur, value } }) => (
            <TextInput
              label="Description"
              placeholder="Describe your recipe"
              value={value}
              onChangeText={onChange}
              onBlur={onBlur}
              error={errors.description?.message}
              multiline
              numberOfLines={3}
            />
          )}
        />

        {/* Category Section */}
        <View style={styles.categoryContainer}>
          <Text style={styles.sectionTitle}>Category</Text>
          <Controller
            control={control}
            name="category"
            render={({ field: { onChange, value } }) => (
              <View style={styles.categoryGrid}>
                {categories.map((cat) => (
                  <TouchableOpacity
                    key={cat}
                    style={[
                      styles.categoryChip,
                      value === cat && styles.categoryChipSelected,
                    ]}
                    onPress={() => onChange(cat)}
                  >
                    <Text
                      style={[
                        styles.categoryChipText,
                        value === cat && styles.categoryChipTextSelected,
                      ]}
                    >
                      {cat}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          />
          {errors.category && (
            <Text style={{ color: colors.error, fontSize: 12, marginTop: 4 }}>
              {errors.category.message}
            </Text>
          )}
        </View>

        {/* Ingredients Section */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Text style={styles.sectionTitle}>Ingredients</Text>
            <Button
              title="Add Ingredient"
              variant="outline"
              size="small"
              onPress={addIngredient}
            />
          </View>
          
          {ingredients.map((ingredient, index) => (
            <View key={ingredient.id} style={styles.ingredientItem}>
              <TextInput
                placeholder="Ingredient name"
                value={ingredient.name}
                onChangeText={(value) => updateIngredient(index, 'name', value)}
                style={styles.ingredientInput}
              />
              <TextInput
                placeholder="Qty"
                value={ingredient.quantity}
                onChangeText={(value) => updateIngredient(index, 'quantity', value)}
                style={styles.quantityInput}
                keyboardType="numeric"
              />
              <TextInput
                placeholder="Unit"
                value={ingredient.unit}
                onChangeText={(value) => updateIngredient(index, 'unit', value)}
                style={styles.unitInput}
              />
              <TouchableOpacity
                style={styles.removeButton}
                onPress={() => removeIngredient(index)}
              >
                <Ionicons name="close-circle" size={24} color={colors.error} />
              </TouchableOpacity>
            </View>
          ))}
        </View>

        {/* Steps Section */}
        <View style={{ marginBottom: 24 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
            <Text style={styles.sectionTitle}>Instructions</Text>
            <Button
              title="Add Step"
              variant="outline"
              size="small"
              onPress={addStep}
            />
          </View>
          
          {steps.map((step, index) => (
            <View key={step.id} style={styles.stepItem}>
              <View style={styles.stepHeader}>
                <View style={styles.stepNumber}>
                  <Text style={styles.stepNumberText}>{step.step_number}</Text>
                </View>
                <TextInput
                  placeholder="Enter step instruction"
                  value={step.instruction_text}
                  onChangeText={(value) => updateStep(index, value)}
                  style={styles.stepInput}
                  multiline
                />
                <TouchableOpacity
                  style={styles.removeButton}
                  onPress={() => removeStep(index)}
                >
                  <Ionicons name="close-circle" size={24} color={colors.error} />
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>

        {/* Submit Button */}
        <Button
          title={isLoading ? 'Saving...' : (isEditMode ? 'Update Recipe' : 'Create Recipe')}
          onPress={handleSubmit(onSubmit)}
          disabled={isLoading}
          style={styles.submitButton}
        />
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
