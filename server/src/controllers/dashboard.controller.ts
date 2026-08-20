import { Response } from "express";

import Clothes from "../models/clothes.model";
import { AuthRequest } from "../types/auth.types";

export const getDashboardStats = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user.id;

    const totalClothes = await Clothes.countDocuments({
      user: userId,
    });

    const favorites = await Clothes.countDocuments({
      user: userId,
      favorite: true,
    });

    const startOfMonth = new Date(
      new Date().getFullYear(),
      new Date().getMonth(),
      1
    );

    const addedThisMonth = await Clothes.countDocuments({
      user: userId,
      createdAt: {
        $gte: startOfMonth,
      },
    });

    res.status(200).json({
      success: true,
      stats: {
        totalClothes,
        favorites,
        addedThisMonth,
        outfitsGenerated: 0,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch dashboard stats.",
    });
  }
};

const getMostFrequent = (items: string[]) => {
  const frequency: Record<string, number> = {};

  items.forEach((item) => {
    if (!item) return;

    frequency[item] = (frequency[item] || 0) + 1;
  });

  const keys = Object.keys(frequency);

  if (keys.length === 0) {
    return "N/A";
  }

  return keys.reduce((a, b) =>
    frequency[a] > frequency[b] ? a : b
  );
};

export const getWardrobeInsights = async (
  req: AuthRequest,
  res: Response
): Promise<void> => {
  try {
    const userId = req.user.id;

    const clothes = await Clothes.find({
      user: userId,
    }).lean();


    if (clothes.length === 0) {
      res.status(200).json({
        success: true,
        insights: {
          dominantColor: "N/A",
          dominantCategory: "N/A",
          dominantSeason: "N/A",
          dominantOccasion: "N/A",
          favoritePercentage: 0,
        },
      });
      return;
    }

    const dominantColor = getMostFrequent(
      clothes.map((item) => item.color.primary)
    );

    const dominantCategory = getMostFrequent(
      clothes.map((item) => item.category)
    );

    const dominantSeason = getMostFrequent(
      clothes.flatMap((item) => item.season)
    );

    const dominantOccasion = getMostFrequent(
      clothes.flatMap((item) => item.occasion)
    );

    const favoritePercentage = Math.round(
      (clothes.filter((item) => item.favorite).length / clothes.length) * 100
    );

    res.status(200).json({
      success: true,
      insights: {
        dominantColor,
        dominantCategory,
        dominantSeason,
        dominantOccasion,
        favoritePercentage,
      },
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to fetch wardrobe insights.",
    });
  }
};