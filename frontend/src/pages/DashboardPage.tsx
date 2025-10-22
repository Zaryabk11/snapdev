"use client";

import React from "react";
import { Link } from "react-router-dom";
import MainLayout from "@/components/MainLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { DollarSign, List, PieChart } from "lucide-react";

const DashboardPage = () => {
  return (
    <MainLayout>
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard Overview</h1>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Expenses Card */}
          <Card className="flex flex-col justify-between">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Manage Expenses</CardTitle>
              <DollarSign className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Add, view, edit, and delete your daily spending records.
              </p>
              <Link to="/expenses">
                <Button className="w-full">Go to Expenses</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Categories Card */}
          <Card className="flex flex-col justify-between">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">Organize Categories</CardTitle>
              <List className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                Create and manage custom categories for your expenses.
              </p>
              <Link to="/categories">
                <Button className="w-full">Go to Categories</Button>
              </Link>
            </CardContent>
          </Card>

          {/* Monthly Summary Card */}
          <Card className="flex flex-col justify-between">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-lg font-medium">View Monthly Summary</CardTitle>
              <PieChart className="h-5 w-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground mb-4">
                See a visual breakdown of your spending habits by month.
              </p>
              <Link to="/monthly-summary">
                <Button className="w-full">View Summary</Button>
              </Link>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  );
};

export default DashboardPage;