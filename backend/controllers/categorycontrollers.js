const getCategories = async (req, res) => {
  try {
    const categories = [
      { _id: "Technology", name: "Technology" },
      { _id: "Programming", name: "Programming" },
      { _id: "Education", name: "Education" },
      { _id: "Lifestyle", name: "Lifestyle" },
      { _id: "Travel", name: "Travel" },
      { _id: "Food", name: "Food" },
      { _id: "Health", name: "Health" },
      { _id: "Entertainment", name: "Entertainment" }
    ];

    res.status(200).json(categories);

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getCategories };