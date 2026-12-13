export interface ProjectItem {
  slug: string;
  num: string;
  className: string;
  tags: string;
  categoryLabel: string;
  title: string;
  sub: string;
  platform: string;
  count: string;
  meta: string;
  image: string;
  alt: string;
  stack: string[];
  summary: string;
  problem: string;
  dataPrep: string;
  methodology: string;
  highlights: string[];
  resultNote: string;
}

export const ALL_PROJECTS: ProjectItem[] = [
  {
    slug: 'ecommerce-rag',
    num: '01 / 08',
    className: 'wg s0',
    tags: 'genai rag',
    categoryLabel: 'Gen AI · RAG',
    title: 'E-commerce Refund & Return RAG',
    sub: 'Retrieval-Augmented Generation · Policy Assistant',
    platform: 'Gen AI · RAG',
    count: 'RAG',
    meta: 'Grounded Policy Q&A',
    image: '/assets/projects/ecommerce-rag.jpg',
    alt: 'E-commerce Refund and Return Policy RAG Model',
    stack: ['Python', 'LangChain', 'Vector DB', 'Embeddings', 'LLM', 'RAG'],
    summary:
      'End-to-end Retrieval-Augmented Generation system that answers customer refund, return window, and eligibility questions strictly grounded in store policy documents with source citations.',
    problem:
      'E-commerce support teams handle repetitive policy questions (return windows, opened-item eligibility, restocking fees, damaged goods), while generic LLMs hallucinate store rules when not grounded in official policy text.',
    dataPrep:
      'Parsed multi-section e-commerce refund and return policy documents into overlapping semantic chunks, preserving section headers and metadata (category, return window, condition rules) before generating dense vector embeddings.',
    methodology:
      'Built a semantic retrieval pipeline using a vector database for top-k similarity search, paired with a constrained system prompt that instructs the LLM to synthesize answers exclusively from retrieved policy chunks and attach exact clause citations.',
    highlights: [
      'Designed recursive chunking with metadata preservation so policy exceptions (e.g., electronics vs. apparel) stay intact.',
      'Implemented dense vector indexing and cosine-similarity top-k retrieval to surface relevant clauses in milliseconds.',
      'Added strict grounding guardrails to refuse out-of-policy queries rather than hallucinating.',
      'Returned structured responses with eligibility status, return window, and cited policy section.',
    ],
    resultNote:
      'Delivers fast, verifiable, citation-backed policy answers suitable for automated customer support deflection.',
  },
  {
    slug: 'ev-purchase-prediction',
    num: '02 / 08',
    className: 'wg s1',
    tags: 'ml',
    categoryLabel: 'Classification · ML',
    title: 'EV Purchase Intention',
    sub: 'Binary Machine Learning Classification',
    platform: 'Machine Learning',
    count: '83.81%',
    meta: 'Test Accuracy',
    image: '/assets/projects/ev-car.jpg',
    alt: 'EV Purchase Intention Prediction',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Classification'],
    summary:
      'Supervised binary classification pipeline predicting whether a prospective buyer will purchase an electric vehicle based on demographics, budget, daily commute, and charging access.',
    problem:
      'Automotive brands and dealerships need to identify high-intent EV buyers early to target incentives and charging-infrastructure messaging effectively.',
    dataPrep:
      'Cleaned survey and consumer attribute records, handled missing values, encoded categorical features (charging availability, vehicle preference), and scaled numerical features (income, daily commute distance).',
    methodology:
      'Trained and benchmarked classification models (Logistic Regression, Random Forest, Gradient Boosting) using stratified train-test splits and cross-validation to select the best generalizing classifier.',
    highlights: [
      'Performed exploratory data analysis (EDA) to uncover how daily commute length and home charging access drive EV adoption.',
      'Built a reproducible Scikit-learn preprocessing + modeling pipeline preventing data leakage.',
      'Evaluated precision, recall, F1-score, and ROC-AUC alongside overall test accuracy.',
    ],
    resultNote:
      'Achieved 83.81% classification accuracy on unseen test data with clear feature-importance interpretability.',
  },
  {
    slug: 'used-car-price-prediction',
    num: '03 / 08',
    className: 'wg s2',
    tags: 'ml',
    categoryLabel: 'Regression · ML',
    title: 'Used Car Price Prediction',
    sub: 'Fair Market Vehicle Valuation',
    platform: 'Machine Learning',
    count: '92.89%',
    meta: 'Validation Score',
    image: '/assets/projects/used-car.jpg',
    alt: 'Used Car Price Prediction',
    stack: ['Python', 'Pandas', 'NumPy', 'Regression', 'Feature Engineering'],
    summary:
      'Regression ensemble pipeline estimating fair market resale value of pre-owned vehicles from make, model, vehicle age, odometer mileage, and condition records.',
    problem:
      'Used car pricing varies nonlinearly across brands, depreciation curves, mileage, and condition, making manual appraisal slow and inconsistent.',
    dataPrep:
      'Engineered domain features including vehicle age from manufacture year, mileage-per-year utilization, and brand-tier encoding; removed price outliers and normalized skewed distributions.',
    methodology:
      'Compared linear baselines against tree-based regression ensembles (Random Forest, Gradient Boosting / XGBoost) with hyperparameter tuning and k-fold cross-validation.',
    highlights: [
      'Engineered depreciation and usage-rate features that significantly reduced prediction residuals.',
      'Applied target/one-hot encoding for high-cardinality make and model attributes.',
      'Evaluated performance with R², RMSE, and MAE to ensure tight valuation bands.',
    ],
    resultNote:
      'Achieved 92.89% validation score, producing reliable fair-market price estimates across diverse vehicle segments.',
  },
  {
    slug: 'pulsar-star-classification',
    num: '04 / 08',
    className: 'wg s3',
    tags: 'ml',
    categoryLabel: 'Classification · ML',
    title: 'Pulsar Star Classification',
    sub: 'Astronomical Signal Candidate Detection',
    platform: 'Machine Learning',
    count: '97.79%',
    meta: 'Test Accuracy',
    image: '/assets/projects/pulsar-star.jpg',
    alt: 'Pulsar Star Data Classification',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Signal Data'],
    summary:
      'High-precision classifier distinguishing true neutron star pulsar candidates from radio frequency interference (RFI) and noise using integrated pulse profile statistics.',
    problem:
      'Radio telescopes capture thousands of candidate signals, the vast majority of which are terrestrial RFI or noise—requiring automated filtering to isolate rare true pulsars.',
    dataPrep:
      'Analyzed 8 continuous statistical features derived from the integrated pulse profile and DM-SNR curve (mean, standard deviation, excess kurtosis, skewness), and addressed class imbalance.',
    methodology:
      'Benchmarked SVM, Random Forest, and Gradient Boosted classifiers with feature scaling and stratified cross-validation to maximize recall on the minority pulsar class without inflating false positives.',
    highlights: [
      'Handled severe class imbalance between genuine pulsars and RFI noise candidates.',
      'Analyzed pulse-profile kurtosis and skewness distributions to verify signal separability.',
      'Tuned decision thresholds for strong precision-recall balance.',
    ],
    resultNote:
      'Reached 97.79% classification accuracy, reliably separating true pulsar candidates from background interference.',
  },
  {
    slug: 'iris-classification',
    num: '05 / 08',
    className: 'wg s4',
    tags: 'ml',
    categoryLabel: 'Classification · ML',
    title: 'Iris Species Classification',
    sub: 'Botanical Pattern Recognition',
    platform: 'Machine Learning',
    count: '90.01%',
    meta: 'Multi-Class Accuracy',
    image: '/assets/projects/iris.jpg',
    alt: 'Iris Dataset Classification',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'EDA', 'Supervised ML'],
    summary:
      'Multi-class supervised learning classifier identifying Iris Setosa, Versicolor, and Virginica species from sepal and petal dimensional measurements.',
    problem:
      'Classifying botanical specimens accurately from morphological measurements where Versicolor and Virginica exhibit overlapping feature boundaries.',
    dataPrep:
      'Performed pairwise feature visualization, standardized sepal/petal length and width measurements, and verified class balance across all three species.',
    methodology:
      'Evaluated K-Nearest Neighbors, Decision Trees, Support Vector Machines, and Logistic Regression using cross-validation and confusion-matrix diagnostics.',
    highlights: [
      'Visualized decision boundaries across petal length/width vs. sepal dimensions.',
      'Compared parametric and non-parametric classifiers on overlapping species.',
      'Validated multi-class generalization via confusion matrix and per-class F1 scores.',
    ],
    resultNote:
      'Achieved 90.01% multi-class accuracy with clean separation of Setosa and strong boundary handling between Versicolor and Virginica.',
  },
  {
    slug: 'alien-vs-predator',
    num: '06 / 08',
    className: 'wg s0',
    tags: 'dl',
    categoryLabel: 'Deep Learning · CNN',
    title: 'Alien vs Predator',
    sub: 'Transfer Learning Image Classifier',
    platform: 'Deep Learning · CNN',
    count: '92.50%',
    meta: 'Validation Accuracy',
    image: '/assets/projects/alien-vs-predator.jpg',
    alt: 'Alien vs Predator CNN Transfer Learning',
    stack: ['Python', 'Deep Learning', 'CNN', 'Transfer Learning', 'Computer Vision'],
    summary:
      'Binary computer vision classifier leveraging pre-trained convolutional neural network (CNN) feature extractors with a custom classification head.',
    problem:
      'Training a deep CNN from scratch on a small image dataset leads to overfitting; transfer learning is needed to achieve strong visual generalization.',
    dataPrep:
      'Resized and normalized input images to match pre-trained backbone expectations and applied data augmentation (random flips, rotations, zoom, and brightness shifts) to expand effective training variety.',
    methodology:
      'Used a pre-trained CNN backbone with frozen early convolutional layers as a feature extractor, attached a regularized dense classification head (Dropout + Global Average Pooling), and fine-tuned top layers.',
    highlights: [
      'Applied real-time image augmentation to prevent overfitting on limited training samples.',
      'Leveraged pre-trained convolutional feature maps for edge, texture, and silhouette recognition.',
      'Monitored training vs. validation loss curves with early stopping and learning-rate scheduling.',
    ],
    resultNote:
      'Achieved 92.50% validation accuracy, demonstrating effective transfer learning on visually complex sci-fi subjects.',
  },
  {
    slug: 'fashion-mnist',
    num: '07 / 08',
    className: 'wg s1',
    tags: 'dl',
    categoryLabel: 'Deep Learning · CNN',
    title: 'Fashion-MNIST Classification',
    sub: 'Convolutional Neural Network (CNN)',
    platform: 'Deep Learning · CNN',
    count: '85.01%',
    meta: 'Test Accuracy',
    image: '/assets/projects/fashion-mnist.jpg',
    alt: 'Fashion-MNIST Image Classification',
    stack: ['Python', 'Deep Learning', 'CNN', 'Computer Vision', 'NumPy'],
    summary:
      'Multi-class apparel recognition CNN classifying 10 clothing categories—sneakers, coats, dresses, ankle boots, shirts, and more—from 28×28 grayscale images.',
    problem:
      'Distinguishing visually similar apparel categories (e.g., Shirt vs. T-shirt/top vs. Pullover) in low-resolution 28×28 grayscale images.',
    dataPrep:
      'Normalized pixel intensities to [0, 1], reshaped tensors for 2D convolution, and created a stratified validation split from the 60,000 training images.',
    methodology:
      'Designed a custom multi-layer CNN with Conv2D + ReLU + MaxPooling blocks, Batch Normalization, Dropout regularization, and a Softmax 10-class output layer.',
    highlights: [
      'Built spatial feature-extraction layers capturing garment silhouettes and textures.',
      'Used Dropout and Batch Normalization to stabilize convergence and curb overfitting.',
      'Inspected per-class confusion matrix to analyze misclassifications among upper-body garments.',
    ],
    resultNote:
      'Achieved 85.01% test accuracy across all 10 apparel classes.',
  },
  {
    slug: 'rain-prediction',
    num: '08 / 08',
    className: 'wg s2',
    tags: 'ml',
    categoryLabel: 'Predictive Analytics · ML',
    title: 'RainCast · Rain Prediction',
    sub: 'Meteorological Rainfall Forecasting',
    platform: 'Machine Learning',
    count: '84.76%',
    meta: 'Test Accuracy',
    image: '/assets/projects/rain-prediction.jpg',
    alt: 'RainCast Rain Prediction',
    stack: ['Python', 'Random Forest', 'Pandas', 'Scikit-learn', 'Analytics'],
    summary:
      'Predictive rainfall classification model using atmospheric pressure, humidity, temperature, and wind speed features to forecast next-day rain.',
    problem:
      'Weather datasets frequently contain missing sensor readings, skewed rainfall distributions, and complex interactions between pressure drops and humidity.',
    dataPrep:
      'Imputed missing meteorological readings, engineered temporal and pressure-delta features, encoded wind direction, and balanced the target class.',
    methodology:
      'Trained a Random Forest classifier and compared it against Decision Trees and Logistic Regression, tuning tree depth and number of estimators via cross-validation.',
    highlights: [
      'Identified afternoon humidity, atmospheric pressure, and sunshine hours as top predictors.',
      'Handled missing weather-station values cleanly without dropping valuable temporal rows.',
      'Evaluated classification accuracy alongside precision/recall for rainy-day detection.',
    ],
    resultNote:
      'Achieved 84.76% rainfall prediction accuracy on unseen meteorological test data.',
  },
];
