import Item from "../models/Item.js";
import cloudinary from '../config/cloudinary.js';


//  Fetch all warehouse items
//  GET /api/items

const fetchItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("department", "departmentName")
      .populate("vendor", "companyName contactEmail");

    res.status(200).json({
      success: true,
      total: items.length,
      items: items,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

//   Fetch single warehouse item
// GET /api/items/:id

const fetchItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id)
      .populate("department", "departmentName details")
      .populate("vendor", "companyName contactEmail contactPhone");

    if (!item) {
      return res.status(404).json({
        success: false,
        error: "Item not found in warehouse",
      });
    }

    res.status(200).json({
      success: true,
      item: item,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// Fetch items needing reorder
// GET /api/items/alerts/reorder

const getReorderAlerts = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("department", "departmentName")
      .populate("vendor", "companyName contactEmail");

    const reorderItems = items.filter((item) => item.needsReorder);

    res.status(200).json({
      success: true,
      total: reorderItems.length,
      items: reorderItems,
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

//   Add new item to warehouse
//  POST /api/items

const addItem = async (req, res) => {
  try {
    let imageUrl = null;
    let cloudinaryId = null;
    
    if (req.body.imageBase64) {
      try {
        const uploadResult = await cloudinary.uploader.upload(req.body.imageBase64, {
          folder: 'warehouse-items',
        });
        imageUrl = uploadResult.secure_url;
        cloudinaryId = uploadResult.public_id;
      } catch (cloudErr) {
        console.error('Cloudinary upload failed:', cloudErr);
        return res.status(400).json({ success: false, error: 'Image upload failed', details: cloudErr.message });
      }
    }

    const itemData = { ...req.body };
    if (imageUrl) itemData.imageUrl = imageUrl;
    if (cloudinaryId) itemData.cloudinaryId = cloudinaryId;

    const item = await Item.create(itemData);

    res.status(201).json({
      success: true,
      item: item,
    });
  } catch (error) {
    console.error('Item creation failed:', error);
    res.status(400).json({ success: false, error: error.message });
  }
};

//  Modify item details
//  PUT /api/items/:id

const modifyItem = async (req, res) => {
  try {
    const existingItem = await Item.findById(req.params.id);
    
    if (!existingItem) {
      return res.status(404).json({
        success: false,
        error: "Item not found in warehouse",
      });
    }

    let imageUrl = existingItem.imageUrl;
    let cloudinaryId = existingItem.cloudinaryId;

    if (req.body.imageBase64 === '') {
      if (existingItem.cloudinaryId) {
        try {
          await cloudinary.uploader.destroy(existingItem.cloudinaryId);
        } catch (cloudErr) {
          // Continue even if deletion fails
        }
      }
      imageUrl = null;
      cloudinaryId = null;
    }
    else if (req.body.imageBase64) {
      if (existingItem.cloudinaryId) {
        try {
          await cloudinary.uploader.destroy(existingItem.cloudinaryId);
        } catch (cloudErr) {
          console.error('Error removing old image:', cloudErr);
        }
      }

      try {
        const uploadResult = await cloudinary.uploader.upload(req.body.imageBase64, {
          folder: 'warehouse-items',
        });
        imageUrl = uploadResult.secure_url;
        cloudinaryId = uploadResult.public_id;
      } catch (cloudErr) {
        console.error('Cloudinary upload failed:', cloudErr);
        return res.status(400).json({ 
          success: false, 
          error: 'Image upload failed', 
          details: cloudErr.message 
        });
      }
    }

    const updateData = { ...req.body };
    updateData.imageUrl = imageUrl || null;
    updateData.cloudinaryId = cloudinaryId || null;
    delete updateData.imageBase64;

    const item = await Item.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      item: item,
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

//    Remove item from warehouse
//   DELETE /api/items/:id

const removeItem = async (req, res) => {
  try {
    const item = await Item.findById(req.params.id);

    if (!item) {
      return res.status(404).json({
        success: false,
        error: "Item not found in warehouse",
      });
    }

    if (item.cloudinaryId) {
      try {
        await cloudinary.uploader.destroy(item.cloudinaryId);
      } catch (cloudErr) {
        console.error('Error removing image:', cloudErr);
      }
    }

    await Item.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      item: {},
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export {
  fetchItems,
  fetchItem,
  getReorderAlerts,
  addItem,
  modifyItem,
  removeItem,
};
