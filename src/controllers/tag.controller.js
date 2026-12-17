import asyncHandler from "../utils/asyncHandler.js";
import { getAllTags } from "../services/tag.service.js";

export const getAllTagsController = asyncHandler(async (req, res) => {
  const tags = await getAllTags();

  res.status(200).json({
    success: true,
    message: "Tags retrieved successfully",
    results: tags.length,
    data: { tags },
  });
});
