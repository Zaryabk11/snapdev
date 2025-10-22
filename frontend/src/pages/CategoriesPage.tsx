"use client";

import React, { useState } from "react";
import MainLayout from "@/components/MainLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter, DialogDescription } from "@/components/ui/dialog";
import { Pencil, Trash2, PlusCircle } from "lucide-react";
import { getAllCategories, createCategory, updateCategory, deleteCategory } from "@/lib/data-store";
import { Category } from "@/types";
import { showSuccess, showError } from "@/utils/toast";

const CategoriesPage = () => {
  const [categories, setCategories] = useState<Category[]>(getAllCategories());
  const [newCategoryName, setNewCategoryName] = useState("");
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [categoryToDelete, setCategoryToDelete] = useState<Category | null>(null);

  const handleCreateCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCategoryName.trim()) {
      showError("Category name cannot be empty.");
      return;
    }
    if (categories.some(cat => cat.name.toLowerCase() === newCategoryName.trim().toLowerCase())) {
      showError("Category with this name already exists.");
      return;
    }

    const newCat = createCategory({ name: newCategoryName.trim() });
    setCategories(getAllCategories()); // Re-fetch to include default 'Uncategorized' if it was just added
    setNewCategoryName("");
    showSuccess(`Category "${newCat.name}" created.`);
  };

  const handleEditCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCategory || !editingCategory.name.trim()) {
      showError("Category name cannot be empty.");
      return;
    }
    if (categories.some(cat => cat.name.toLowerCase() === editingCategory.name.trim().toLowerCase() && cat.category_id !== editingCategory.category_id)) {
      showError("Category with this name already exists.");
      return;
    }
    
    updateCategory(editingCategory);
    setCategories(getAllCategories());
    setIsDialogOpen(false);
    setEditingCategory(null);
    showSuccess(`Category "${editingCategory.name}" updated.`);
  };

  const handleDeleteCategory = () => {
    if (categoryToDelete) {
      if (categoryToDelete.name === "Uncategorized") {
        showError("The 'Uncategorized' category cannot be deleted.");
        setIsDeleteDialogOpen(false);
        setCategoryToDelete(null);
        return;
      }
      deleteCategory(categoryToDelete.category_id);
      setCategories(getAllCategories());
      setIsDeleteDialogOpen(false);
      setCategoryToDelete(null);
      showSuccess(`Category "${categoryToDelete.name}" deleted.`);
    }
  };

  return (
    <MainLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Manage Categories</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Add New Category Card */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Add New Category</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreateCategory} className="space-y-4">
                <div>
                  <Label htmlFor="newCategoryName">Category Name</Label>
                  <Input
                    id="newCategoryName"
                    value={newCategoryName}
                    onChange={(e) => setNewCategoryName(e.target.value)}
                    placeholder="e.g., Groceries, Transport"
                  />
                </div>
                <Button type="submit" className="w-full">
                  <PlusCircle className="mr-2 h-4 w-4" /> Create Category
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Categories List Card */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Existing Categories</CardTitle>
            </CardHeader>
            <CardContent>
              {categories.length === 0 ? (
                <p className="text-muted-foreground">No categories created yet.</p>
              ) : (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Name</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {categories.map((category) => (
                      <TableRow key={category.category_id}>
                        <TableCell className="font-medium">{category.name}</TableCell>
                        <TableCell className="text-right">
                          <Button
                            variant="ghost"
                            size="sm"
                            className="mr-2"
                            onClick={() => {
                              setEditingCategory(category);
                              setIsDialogOpen(true);
                            }}
                            disabled={category.name === "Uncategorized"}
                          >
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button
                            variant="destructive"
                            size="sm"
                            onClick={() => {
                              setCategoryToDelete(category);
                              setIsDeleteDialogOpen(true);
                            }}
                            disabled={category.name === "Uncategorized"}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Edit Category Dialog */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Category</DialogTitle>
              <DialogDescription>
                Make changes to your category here. Click save when you're done.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleEditCategory} className="space-y-4">
              <div>
                <Label htmlFor="editCategoryName">Category Name</Label>
                <Input
                  id="editCategoryName"
                  value={editingCategory?.name || ""}
                  onChange={(e) =>
                    setEditingCategory(
                      editingCategory ? { ...editingCategory, name: e.target.value } : null
                    )
                  }
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setIsDialogOpen(false)}>
                  Cancel
                </Button>
                <Button type="submit">Save changes</Button>
              </DialogFooter>
            </form>
          </DialogContent>
        </Dialog>

        {/* Delete Category Confirmation Dialog */}
        <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Are you absolutely sure?</DialogTitle>
              <DialogDescription>
                This action cannot be undone. This will permanently delete the category "
                {categoryToDelete?.name}" and re-assign any associated expenses to "Uncategorized".
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>
                Cancel
              </Button>
              <Button variant="destructive" onClick={handleDeleteCategory}>
                Delete
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </MainLayout>
  );
};

export default CategoriesPage;