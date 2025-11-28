import { Experience, Project, SkillCategory, Education } from './types';

export const PERSONAL_INFO = {
  name: "Sagar Rana",
  title: "Geomatics Engineer & Data Analyst",
  location: "Denton, Texas",
  email: "sagarrana@my.unt.edu",
  phone: "+1 (940) 629 9470",
  github: "github.com/saagar-rana",
  bio: "Master's student in Geography with a concentration in Data Analytics at the University of North Texas. Experienced in Geospatial AI, Deep Learning, and Web GIS with a strong background in Geomatics Engineering."
};

export const EDUCATION: Education[] = [
  {
    institution: "University of North Texas",
    degree: "Master's in Geography (Data Analytics)",
    period: "Aug 2025 - Present",
    location: "Denton, Texas",
    details: "Research Assistant focusing on LiDAR deep learning tools."
  },
  {
    institution: "Kathmandu University",
    degree: "Bachelor of Engineering in Geomatics Engineering",
    period: "Sep 2019 - July 2024",
    location: "Kathmandu, Nepal",
    details: "CGPA: 3.87 / 4.0"
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: "unt-ra",
    company: "University of North Texas",
    role: "Research and Teaching Assistant",
    period: "Aug 2025 - Present",
    location: "Denton, TX",
    description: [
      "Research and development of LiDAR deep learning tools in ArcGIS Pro for processing and segmentation of point clouds.",
      "Tutoring for GEOG 4560 – Introduction to Python Programming."
    ]
  },
  {
    id: "upwork",
    company: "Upwork",
    role: "Freelance Geospatial Analyst",
    period: "Sep 2024 - July 2025",
    description: [
      "Completed 3 geospatial projects regarding geospatial analysis using Python and ArcGIS Pro in the USA and Europe.",
      "Earned 'Rising Talent' badge."
    ]
  },
  {
    id: "istem",
    company: "I.STEM Lab Pvt. Ltd.",
    role: "Geospatial AI Research Associate",
    period: "Aug 2024 – July 2025",
    description: [
      "Conducted research on geospatial AI to model climate patterns, transportation innovation, and predict environmental changes.",
      "Collaborated with team for development of 'GeoGPT' LLM tool, incorporating various documentation, laws and data sources."
    ]
  },
  {
    id: "naxa",
    company: "NAXA Pvt. Ltd.",
    role: "Geospatial AI Intern",
    period: "Mar 2024 - May 2024",
    description: [
      "Conducted advanced spatial analysis and geoprocessing, including image segmentation and object-based image analysis using GIS and Python.",
      "Developed and implemented remote sensing and statistical methodologies for land use/land cover classification.",
      "Utilized machine learning algorithms and deep learning platforms (PyTorch)."
    ]
  }
];

export const PROJECTS: Project[] = [
  {
    id: "crop-yield",
    title: "Crop Yield Prediction",
    description: "Developed a machine learning model to estimate crop yields based on soil quality, weather conditions, and historical data. Achieved 75% accuracy using multispectral vegetation indices.",
    tags: ["Machine Learning", "Python", "Data Analysis"]
  },
  {
    id: "race-course",
    title: "Race Course Boundary Extraction",
    description: "Applied machine learning techniques and GIS to segment over 100 racing circuits from high-resolution images efficiently. Automated georeferencing for PNG images.",
    tags: ["GIS", "Automated Georeferencing", "Python"]
  },
  {
    id: "plant-disease",
    title: "Plant Disease Classification",
    description: "Used CNN and Transformers architectures for classification of plant disease using plant leaves achieving over 99% accuracy. Deployed in a Flutter mobile app.",
    tags: ["Deep Learning", "CNN", "Flutter", "Transformers"]
  },
  {
    id: "earthquake",
    title: "Earthquake Damage Assessment",
    description: "Used Mask-RCNN for instance segmentation to assess earthquake damage in Jarjarkot district of Nepal using satellite imagery.",
    tags: ["Mask-RCNN", "Satellite Imagery", "PyTorch"]
  },
  {
    id: "land-cover",
    title: "Land Cover Classification",
    description: "Downloaded Sentinel-2 dataset from Google Earth Engine and utilized different machine learning approaches for accurate classification in 6 classes in Kathmandu.",
    tags: ["Google Earth Engine", "Sentinel-2", "Remote Sensing"]
  }
];

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "Java", "SQL", "Dart", "HTML", "Javascript"]
  },
  {
    category: "Frameworks & Libs",
    items: ["Django", "Flutter", "PyTorch", "Geopandas", "Numpy", "YOLO", "Mapbox", "GDAL", "Cartopy"]
  },
  {
    category: "Platforms & Tools",
    items: ["Linux", "VS Code", "QGIS", "Google Earth Engine", "ArcGIS Pro", "Jupyter Notebook"]
  },
  {
    category: "Core Competencies",
    items: ["GIS", "Remote Sensing", "Photogrammetry", "Web GIS", "SDBMS", "Deep Learning"]
  }
];

export const RESUME_TEXT = `
  Name: ${PERSONAL_INFO.name}
  Title: ${PERSONAL_INFO.title}
  Education: 
  - ${EDUCATION[0].degree} at ${EDUCATION[0].institution} (${EDUCATION[0].period})
  - ${EDUCATION[1].degree} at ${EDUCATION[1].institution} (${EDUCATION[1].period})
  
  Experience:
  ${EXPERIENCE.map(e => `- ${e.role} at ${e.company} (${e.period}): ${e.description.join(' ')}`).join('\n')}
  
  Projects:
  ${PROJECTS.map(p => `- ${p.title}: ${p.description}`).join('\n')}
  
  Skills:
  ${SKILLS.map(s => `- ${s.category}: ${s.items.join(', ')}`).join('\n')}
  
  Achievements:
  - Runner-Up Hackathon for Field Mapping Task-Splitting Algorithm (May 2023)
  - Runner-Up House Numbering Algorithm (Sep 2023)
  - Web Mapping and Web GIS from Dev to Deployment: GeoDjango (Aug 2023)
  - Introduction to Quantum Computing (May 2024)
`;
