import menuModel from "../models/menu.model.js";

async function addMenu(req, res) {
  try {
    const { name, desc, category, price, images } = req.body;

    const menu = await menuModel.create({
      name,
      desc,
      category,
      price,
      images,
    });

    return res.status(201).json({
      success: true,
      message: "Menu Added Successfully",
      menu: {
        name: menu.name,
        price: menu.price,
      },
    });
  } catch (error) {
    console.log("Add Menu Error:", error);

    return res.status(500).json({
      success: false,
      message: "Menu creation failed",
      error: error.message,
    });
  }
}

async function getMenu(req, res) {
  try {
    const menuData = await menuModel.find();

    if (menuData.length === 0) {
      res.status(400).json({
        message: "getting menu data faild",
      });
    }
    return res.status(200).json({
      menuData,
    });
  } catch (error) {
    console.log("Menu Not found", error);
    res.status(400).json({
      message: "get menu data faild",
    });
  }
}



export { addMenu, getMenu };
