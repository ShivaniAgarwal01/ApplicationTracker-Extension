const Application = require("../models/Application");
const { Op } = require("sequelize");

// Get all applications for user
exports.getApplications = async (req, res) => {
  try {
    const applications = await Application.findAll({
      where: { userId: req.userId },
      order: [["createdAt", "DESC"]],
    });

    res.json(applications);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get single application
exports.getApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    res.json(application);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Create new application
exports.createApplication = async (req, res) => {
  try {
    const { company, position, location, jobUrl, salary, source } = req.body;

    if (!company || !position) {
      return res.status(400).json({ error: "Company and position required" });
    }

    const application = await Application.create({
      userId: req.userId,
      company,
      position,
      location,
      jobUrl,
      salary,
      source,
    });

    res.status(201).json({
      message: "Application saved successfully",
      application,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update application
exports.updateApplication = async (req, res) => {
  try {
    const { status, notes, followUpDate } = req.body;

    const application = await Application.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }
    
    console.log("BODY:", req.body);
    const updateData = {};

    if (status !== undefined) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;
    if (followUpDate) {
      updateData.followUpDate = followUpDate;
    } else {
      updateData.followUpDate = null;
    }

    await application.update(updateData);

    res.json({ message: "Application updated", application });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete application
exports.deleteApplication = async (req, res) => {
  try {
    const application = await Application.findOne({
      where: { id: req.params.id, userId: req.userId },
    });

    if (!application) {
      return res.status(404).json({ error: "Application not found" });
    }

    await application.destroy();

    res.json({ message: "Application deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get dashboard stats
exports.getDashboardStats = async (req, res) => {
  try {
    const applications = await Application.findAll({
      where: { userId: req.userId },
    });

    const stats = {
      totalApplications: applications.length,
      appliedCount: applications.filter((app) => app.status === "Applied")
        .length,
      interviewingCount: applications.filter(
        (app) => app.status === "Interviewing",
      ).length,
      rejectedCount: applications.filter((app) => app.status === "Rejected")
        .length,
      offerCount: applications.filter((app) => app.status === "Offer").length,
      acceptedCount: applications.filter((app) => app.status === "Accepted")
        .length,
      applicationsByMonth: getApplicationsByMonth(applications),
      topCompanies: getTopCompanies(applications),
    };

    res.json(stats);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

function getApplicationsByMonth(applications) {
  const months = {};
  applications.forEach((app) => {
    const month = new Date(app.appliedDate).toLocaleDateString("en-US", {
      month: "short",
      year: "numeric",
    });
    months[month] = (months[month] || 0) + 1;
  });
  return months;
}

function getTopCompanies(applications) {
  const companies = {};
  applications.forEach((app) => {
    companies[app.company] = (companies[app.company] || 0) + 1;
  });
  return Object.entries(companies)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 5)
    .map(([company, count]) => ({ company, count }));
}
