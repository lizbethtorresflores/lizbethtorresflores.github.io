// Complete EuroSAT study, published from the final notebook.
(() => {
  const repository = 'https://github.com/lizbethtorresflores/eurosat-land-cover-classification';
  const notebook = 'projet_a_eurosat_g1_complet.ipynb';
  const colab = `https://colab.research.google.com/github/lizbethtorresflores/eurosat-land-cover-classification/blob/main/${notebook}`;
  const translations = {
    en: {
      type: 'REMOTE SENSING · MACHINE LEARNING · 2026',
      title: 'EuroSAT · From spectral statistics to deep learning',
      description: 'Supervised learning, clustering and neural networks on 27,000 Sentinel-2 patches. ResNet-18 reaches 0.9510 macro F1 on the spatial test, averaged over three seeds.',
      context: 'This academic team project studies ten EuroSAT land cover classes. Each of the 27,000 Sentinel-2 patches contains 64 × 64 pixels and 13 spectral bands. Starting from a course notebook, we studied classification with spectral statistics, groups discovered without labels, and convolutional networks compared with classical models.',
      work: 'We checked duplicates, extracted 26 spectral statistics and used geographic blocks for evaluation. The supervised study combines scaling and Random Forest. Unsupervised exploration compares PCA, K-Means, Gaussian mixtures and Kohonen maps, with LOF and kNN for unusual patches. Finally, we compared Random Forest and XGBoost with a small CNN trained from scratch and an ImageNet-pretrained ResNet-18 adapted to all 13 bands, with three seeds per model.',
      result: 'In the common training-only comparison, test macro F1 (mean ± standard deviation over three seeds) is 0.8201 ± 0.0029 for Random Forest, 0.8471 ± 0.0003 for XGBoost, 0.9034 ± 0.0184 for the small CNN and 0.9510 ± 0.0073 for ResNet-18. ResNet-18 averages 95.01% accuracy. The full notebook includes code, saved outputs, learning curves, confusion matrices and error analysis.',
      deepDive: [
        { title: 'A shared geographic protocol', text: 'The split uses 50 km blocks and at least 2 km between patch centers in different sets: 16,995 training, 4,144 validation and 5,528 test patches, with 333 buffer exclusions. Preprocessing is fitted on training data. The earlier supervised section refits Random Forest on training plus validation; its 0.836 macro F1 belongs to that separate protocol.' },
        { title: 'Unsupervised exploration', text: 'We compared spectral statistics, PCA representations and textures. K-Means with four groups was selected without class labels; these groups do not correspond one-to-one with the ten land cover classes. Gaussian mixtures, an 18 × 18 Kohonen map and LOF/kNN offer complementary views of structure and unusual patches.' },
        { title: 'Neural networks and measured cost', text: 'Both networks use per-band normalization and shared flips and 90° rotations across all bands. Checkpoints and models are selected on validation. Mean recorded training times are about 18 minutes for the small CNN on CPU and 49 minutes for ResNet-18 on Intel graphics via DirectML, versus seconds for classical baselines; these times depend on the hardware.' },
        { title: 'Uncertainty and limits', text: 'For seed 0, paired spatial-block bootstrap gives a ResNet-18 minus XGBoost macro F1 difference of +0.1096, with a 95% interval of [+0.0923, +0.1419] over 400 resamples. This differs from variability across seeds. All sections reuse the same spatial test, so this is not an independent external validation. Other regions or dates require new evaluation. Softmax scores are uncalibrated; architecture, pretraining and data representation change together.' }
      ],
      captions: ['EuroSAT examples: AnnualCrop, Forest and HerbaceousVegetation, with adjusted display contrast.', 'Final comparison on the same spatial test: mean macro F1 and training time, with three seeds per model.', 'ResNet-18 test confusion matrices for seed 0: counts and recall within each true class.'],
      readLabel: 'Read full notebook', downloadLabel: 'Download .ipynb', colabLabel: 'Open in Colab'
    },
    fr: {
      type: 'TÉLÉDÉTECTION · APPRENTISSAGE AUTOMATIQUE · 2026',
      title: 'EuroSAT · Des statistiques spectrales au deep learning',
      description: 'Apprentissage supervisé, clustering et réseaux de neurones sur 27 000 patches Sentinel-2. ResNet-18 atteint un F1 macro de 0,9510 sur le test spatial, en moyenne sur trois graines.',
      context: 'Ce projet académique en groupe étudie dix classes d’occupation du sol dans EuroSAT. Chacun des 27 000 patches Sentinel-2 comporte 64 × 64 pixels et 13 bandes spectrales. À partir d’un notebook de cours, nous avons étudié la classification par statistiques spectrales, les groupes obtenus sans étiquettes et l’apport des réseaux convolutifs face aux modèles classiques.',
      work: 'Nous avons vérifié les doublons, extrait 26 statistiques spectrales et construit une évaluation par blocs géographiques. La partie supervisée associe normalisation et forêt aléatoire. La partie non supervisée compare ACP, K-Means, mélanges gaussiens et cartes de Kohonen, avec LOF et kNN pour les patches atypiques. Enfin, Random Forest et XGBoost sont comparés à une petite CNN entraînée de zéro et à ResNet-18 pré-entraîné sur ImageNet, adapté aux 13 bandes, avec trois graines par modèle.',
      result: 'Dans la comparaison commune sur l’apprentissage seul, le F1 macro de test (moyenne ± écart-type sur trois graines) vaut 0,8201 ± 0,0029 pour Random Forest, 0,8471 ± 0,0003 pour XGBoost, 0,9034 ± 0,0184 pour la petite CNN et 0,9510 ± 0,0073 pour ResNet-18. Ce dernier atteint 95,01 % d’accuracy moyenne. Le notebook complet conserve le code, les sorties, les courbes d’apprentissage, les matrices de confusion et l’analyse des erreurs.',
      deepDive: [
        { title: 'Un protocole géographique commun', text: 'Le découpage utilise des blocs de 50 km et au moins 2 km entre les centres des patches d’ensembles différents : 16 995 patches d’apprentissage, 4 144 de validation et 5 528 de test ; 333 sont exclus par la zone tampon. Les prétraitements sont ajustés sur l’apprentissage. La première partie supervisée réajuste la forêt sur apprentissage et validation : son F1 de 0,836 relève de ce protocole distinct.' },
        { title: 'Exploration sans étiquettes', text: 'Nous comparons statistiques spectrales, représentations ACP et textures. K-Means à quatre groupes est retenu sans utiliser les classes ; ses groupes ne correspondent pas un à un aux dix types de terrain. Les mélanges gaussiens, une carte de Kohonen de 18 × 18 et LOF/kNN complètent l’étude des structures et des patches atypiques.' },
        { title: 'Réseaux et coût mesuré', text: 'Les deux réseaux utilisent une normalisation par bande et les mêmes retournements et rotations de 90° sur les 13 bandes. Les checkpoints et modèles sont choisis sur validation. Les durées moyennes enregistrées sont d’environ 18 minutes pour la petite CNN sur CPU et 49 minutes pour ResNet-18 sur GPU Intel via DirectML, contre quelques secondes pour les références classiques ; elles dépendent du matériel.' },
        { title: 'Incertitudes et limites', text: 'Pour la graine 0, le bootstrap apparié par blocs estime un écart de F1 ResNet-18 moins XGBoost de +0,1096, avec un intervalle à 95 % de [+0,0923 ; +0,1419] sur 400 répétitions. Cet intervalle diffère de la variabilité entre graines. Toutes les parties réutilisent le même test spatial : il ne s’agit pas d’une validation externe indépendante. D’autres régions ou dates demandent une nouvelle évaluation. Les scores softmax ne sont pas calibrés ; architecture, pré-entraînement et représentation changent ensemble.' }
      ],
      captions: ['Exemples EuroSAT : AnnualCrop, Forest et HerbaceousVegetation, avec contraste ajusté pour l’affichage.', 'Comparaison finale sur le même test spatial : F1 macro moyen et durée d’entraînement, avec trois graines par modèle.', 'Matrices de confusion de ResNet-18 sur le test, graine 0 : effectifs et rappel par vraie classe.'],
      readLabel: 'Lire le notebook complet', downloadLabel: 'Télécharger .ipynb', colabLabel: 'Ouvrir dans Colab'
    },
    es: {
      type: 'TELEDETECCIÓN · APRENDIZAJE AUTOMÁTICO · 2026',
      title: 'EuroSAT · De las estadísticas espectrales al deep learning',
      description: 'Aprendizaje supervisado, clustering y redes neuronales con 27.000 imágenes Sentinel-2. ResNet-18 alcanza un F1 macro de 0,9510 en el test espacial, como media de tres semillas.',
      context: 'Este proyecto académico en equipo estudia diez clases de cobertura del suelo en EuroSAT. Cada una de las 27.000 imágenes Sentinel-2 tiene 64 × 64 píxeles y 13 bandas espectrales. A partir de un notebook docente, abordamos la clasificación mediante estadísticas espectrales, los grupos que aparecen sin etiquetas y la comparación entre redes convolucionales y modelos clásicos.',
      work: 'Comprobamos duplicados, extrajimos 26 estadísticas espectrales y construimos una evaluación por bloques geográficos. La parte supervisada combina normalización y Random Forest. La parte no supervisada compara PCA, K-Means, mezclas gaussianas y mapas de Kohonen, con LOF y kNN para imágenes atípicas. Finalmente, comparamos Random Forest y XGBoost con una CNN pequeña entrenada desde cero y ResNet-18 preentrenada en ImageNet, adaptada a las 13 bandas, con tres semillas por modelo.',
      result: 'En la comparación común con entrenamiento solo, el F1 macro de test (media ± desviación estándar de tres semillas) es 0,8201 ± 0,0029 para Random Forest, 0,8471 ± 0,0003 para XGBoost, 0,9034 ± 0,0184 para la CNN pequeña y 0,9510 ± 0,0073 para ResNet-18. Esta última alcanza una exactitud media del 95,01 %. El notebook completo conserva código, salidas, curvas de aprendizaje, matrices de confusión y análisis de errores.',
      deepDive: [
        { title: 'Un protocolo geográfico común', text: 'Usamos bloques de 50 km y al menos 2 km entre centros de imágenes de conjuntos distintos: 16.995 de entrenamiento, 4.144 de validación y 5.528 de test; 333 quedan fuera por la zona de separación. Los preprocesamientos se ajustan con entrenamiento. La primera parte supervisada reajusta Random Forest con entrenamiento y validación: su F1 de 0,836 corresponde a ese protocolo distinto.' },
        { title: 'Exploración sin etiquetas', text: 'Comparamos estadísticas espectrales, representaciones PCA y texturas. Se selecciona K-Means con cuatro grupos sin utilizar las clases; estos grupos no equivalen uno a uno a los diez tipos de terreno. Las mezclas gaussianas, un mapa de Kohonen de 18 × 18 y LOF/kNN complementan el análisis de estructuras e imágenes atípicas.' },
        { title: 'Redes y coste medido', text: 'Ambas redes usan normalización por banda y los mismos giros de 90° y reflejos en las 13 bandas. Los checkpoints y modelos se eligen con validación. Los tiempos medios registrados son unos 18 minutos para la CNN pequeña en CPU y 49 minutos para ResNet-18 en GPU Intel mediante DirectML, frente a segundos para los modelos clásicos; dependen del equipo utilizado.' },
        { title: 'Incertidumbre y límites', text: 'Para la semilla 0, el bootstrap pareado por bloques estima una diferencia de F1 de ResNet-18 menos XGBoost de +0,1096, con intervalo al 95 % de [+0,0923; +0,1419] en 400 remuestreos. Este intervalo es distinto de la variabilidad entre semillas. Todas las partes reutilizan el mismo test espacial: no constituye una validación externa independiente. Otras regiones o fechas requieren nueva evaluación. Los valores softmax no están calibrados; arquitectura, preentrenamiento y representación cambian a la vez.' }
      ],
      captions: ['Ejemplos EuroSAT: AnnualCrop, Forest y HerbaceousVegetation, con contraste ajustado para su visualización.', 'Comparación final en el mismo test espacial: F1 macro medio y tiempo de entrenamiento, con tres semillas por modelo.', 'Matrices de confusión de ResNet-18 en test, semilla 0: cantidades y recall por clase real.'],
      readLabel: 'Leer el notebook completo', downloadLabel: 'Descargar .ipynb', colabLabel: 'Abrir en Colab'
    }
  };
  for (const lang of ['en', 'fr', 'es']) {
    const { captions, readLabel, downloadLabel, colabLabel, ...content } = translations[lang];
    const images = ['assets/eurosat-patches-rgb.png', 'assets/eurosat-dl-comparison.png', 'assets/eurosat-resnet-confusion.png'].map((src, index) => ({ src, caption: captions[index] }));
    const project = {
      id: 'eurosat', category: 'vision', ...content,
      tech: ['Python', 'scikit-learn', 'PyTorch', 'XGBoost', 'Sentinel-2'],
      image: images[0].src, imageAlt: images[0].caption, images,
      links: [[readLabel, 'notebooks/eurosat.html'], [downloadLabel, `notebooks/${notebook}`], ['GitHub', repository], [colabLabel, colab]]
    };
    const projects = copy[lang].projects;
    const existing = projects.findIndex(item => item.id === 'eurosat');
    if (existing >= 0) projects.splice(existing, 1, project);
    else projects.splice(projects.findIndex(item => item.id === 'vis-swir') + 1, 0, project);
  }
})();
