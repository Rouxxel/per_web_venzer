import { defineProject } from "../types";

export default defineProject({
  id: "emotion-detection",
  title: "Emotional Detection Deep Learning model",
  image: "/images/deep_learning/deep_learning.png",
  tags: [
    "Python",
    "TensorFlow",
    "Deep Learning",
    "EDA",
    "CNN",
    "DenseNet121",
    "Transfer Learning",
    "Emotion Detection",
    "Computer Vision",
    "OpenCV",
    "FER",
    "Kaggle",
    "pandas",
    "numpy",
    "matplotlib",
    "Docker",
    "pytest",
  ],
  classifications: ["AI/Data", "Research/Experimental", "MLOps", "University"],
  links: {
    github: "https://github.com/Rouxxel/Emotion_detection_DL_model_from_images",
  },
  description: {
    en: "Deep learning project for detecting 7 emotions from grayscale face images using transfer learning (DenseNet121) and a custom CNN, with CLI, webcam UI so it is possible to test the trained model live with their own faces, FER dataset from Kaggle and optional TFLite/TensorRT/ONNX optimization.",
    es: "Proyecto de deep learning para detectar 7 emociones a partir de imágenes faciales en escala de grises usando transfer learning (DenseNet121) y una CNN personalizada, con CLI, interfaz de webcam para pruebas en vivo, dataset FER de Kaggle y optimización opcional con TFLite/TensorRT/ONNX.",
    fr: "Projet de deep learning pour détecter 7 émotions à partir d’images faciales en niveaux de gris, utilisant transfer learning (DenseNet121) et un CNN personnalisé, avec CLI, interface webcam pour tests en direct, dataset FER de Kaggle, et optimisation optionnelle TFLite/TensorRT/ONNX.",
    de: "Deep-Learning-Projekt zur Erkennung von 7 Emotionen aus Graustufen-Gesichtsbildern mit Transfer Learning (DenseNet121) und einer eigenen CNN, inkl. CLI, Webcam-UI für Live-Tests, FER-Dataset von Kaggle und optionaler TFLite/TensorRT/ONNX-Optimierung.",
  },
});
