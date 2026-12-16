---
name: 'alert-alergenos'
displayName: 'AllerScan AI'
group: 'academic'
order: 1
iconName: 'biotech'
githubUrl: 'https://github.com/nbazaes/alert-alergenos'
tags:
  - 'Python'
  - 'FastAPI'
  - 'OpenCV'
  - 'ONNX · BETO'
  - 'Gemini'
  - 'React'
  - 'Kotlin'
category:
  en: 'INACAP · Applied AI & Computer Vision'
  es: 'INACAP · IA Aplicada y Visión por Computador'
description:
  en: 'Smart ingredient and hidden allergen scanner built around Chile’s 14 mandatory MINSAL allergens. Combines OpenCV preprocessing, local OCR (PaddleOCR ONNX), and a locally fine-tuned BETO model with Gemini Flash fallback to return a safety traffic-light rating on web or Android.'
  es: 'Escáner inteligente de ingredientes y alérgenos ocultos basado en los 14 alérgenos obligatorios del MINSAL (Chile). Combina preprocesamiento con OpenCV, OCR local (PaddleOCR ONNX) y un modelo BETO entrenado localmente con respaldo en Gemini Flash para entregar un semáforo de seguridad desde web o Android.'
metrics:
  en:
    - 'Hybrid cascade: local PaddleOCR ONNX + BETO ONNX + Gemini Flash'
    - 'BETO v2 model (28 MINSAL labels) reaching 97.1% micro Recall'
    - 'Pre-inference OpenCV quality guardrail + web and Android clients'
  es:
    - 'Cascada híbrida: PaddleOCR ONNX + BETO ONNX local + Gemini Flash'
    - 'Modelo BETO v2 (28 etiquetas MINSAL) con 97.1% micro Recall'
    - 'Guardrail sanitario pre-inferencia con OpenCV + app web y Android'
---
