import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { DoubleArrow } from '../ArrowIcon';

gsap.registerPlugin(ScrollTrigger);

export interface SelectedProject {
  slug: string;
  num: string;
  type: string;
  title: string;
  sub: string;
  desc: string;
  tags: string[];
  metric: string;
  metricLabel: string;
  image: string;
}

export const SELECTED_WORKS: SelectedProject[] = [
  {
    slug: 'ecommerce-rag',
    num: '01 / 08',
    type: 'Gen AI · RAG',
    title: 'E-commerce Refund & Return RAG',
    sub: 'Retrieval-Augmented Generation · Policy Assistant',
    desc: 'An end-to-end RAG pipeline that ingests multi-page e-commerce refund and return policies, retrieves exact policy clauses via semantic vector search, and generates grounded, citation-backed customer answers.',
    tags: ['RAG', 'Gen AI', 'LangChain', 'Vector DB', 'Python'],
    metric: 'RAG',
    metricLabel: 'grounded policy retrieval with citations',
    image: '/assets/projects/ecommerce-rag.jpg',
  },
  {
    slug: 'ev-purchase-prediction',
    num: '02 / 08',
    type: 'Classification · ML',
    title: 'EV Purchase Intention',
    sub: 'Binary Machine Learning Classification',
    desc: 'Predicts whether a prospective buyer will purchase an electric vehicle based on demographics, budget, daily commute distance, and charging infrastructure access.',
    tags: ['Python', 'Scikit-learn', 'Pandas', 'Classification'],
    metric: '83.81%',
    metricLabel: 'classification accuracy on test set',
    image: '/assets/projects/ev-car.jpg',
  },
  {
    slug: 'used-car-price-prediction',
    num: '03 / 08',
    type: 'Regression · ML',
    title: 'Used Car Price Prediction',
    sub: 'Fair Market Vehicle Valuation',
    desc: 'Feature engineering and regression ensemble pipeline estimating fair market resale value from vehicle make, model, age, odometer mileage, and exterior condition.',
    tags: ['Python', 'Regression', 'Feature Engineering', 'NumPy'],
    metric: '92.89%',
    metricLabel: 'model score on validation data',
    image: '/assets/projects/used-car.jpg',
  },
  {
    slug: 'pulsar-star-classification',
    num: '04 / 08',
    type: 'Classification · ML',
    title: 'Pulsar Star Classification',
    sub: 'Astronomical Signal Candidate Detection',
    desc: 'Identifies genuine neutron star pulsar candidates against radio frequency interference (RFI) and background noise from cosmic radio signal profiles.',
    tags: ['Python', 'Machine Learning', 'Pandas', 'Signal Data'],
    metric: '97.79%',
    metricLabel: 'classification accuracy',
    image: '/assets/projects/pulsar-star.jpg',
  },
  {
    slug: 'iris-classification',
    num: '05 / 08',
    type: 'Classification · ML',
    title: 'Iris Species Classification',
    sub: 'Botanical Pattern Recognition',
    desc: 'Multi-class supervised learning classifier distinguishing Iris Setosa, Versicolor, and Virginica species using sepal and petal length and width measurements.',
    tags: ['Python', 'Scikit-learn', 'Supervised ML', 'EDA'],
    metric: '90.01%',
    metricLabel: 'multi-class accuracy',
    image: '/assets/projects/iris.jpg',
  },
  {
    slug: 'alien-vs-predator',
    num: '06 / 08',
    type: 'Deep Learning · CNN',
    title: 'Alien vs Predator',
    sub: 'Transfer Learning Image Classifier',
    desc: 'Binary computer vision classifier leveraging pre-trained convolutional neural network (CNN) feature extractors with a custom classification head.',
    tags: ['Deep Learning', 'CNN', 'Transfer Learning', 'Python'],
    metric: '92.50%',
    metricLabel: 'validation accuracy',
    image: '/assets/projects/alien-vs-predator.jpg',
  },
  {
    slug: 'fashion-mnist',
    num: '07 / 08',
    type: 'Deep Learning · CNN',
    title: 'Fashion-MNIST Classification',
    sub: 'Convolutional Neural Network (CNN)',
    desc: 'Multi-class apparel recognition system classifying 10 clothing categories—sneakers, coats, dresses, ankle boots, and more—through convolutional feature extraction.',
    tags: ['Deep Learning', 'CNN', 'Computer Vision', 'Python'],
    metric: '85.01%',
    metricLabel: 'test accuracy across 10 classes',
    image: '/assets/projects/fashion-mnist.jpg',
  },
  {
    slug: 'rain-prediction',
    num: '08 / 08',
    type: 'Predictive Analytics · ML',
    title: 'RainCast · Rain Prediction',
    sub: 'Meteorological Rainfall Forecasting',
    desc: 'Predictive rainfall modeling using atmospheric pressure, humidity, temperature, and wind speed features with Python and Random Forest classification.',
    tags: ['Python', 'Random Forest', 'Machine Learning', 'Analytics'],
    metric: '84.76%',
    metricLabel: 'rainfall prediction accuracy',
    image: '/assets/projects/rain-prediction.jpg',
  },
];

export function SelectedWorkSection() {
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add('(min-width: 1001px)', () => {
      const cards = gsap.utils.toArray<HTMLElement>('.wkc');
      cards.forEach((n, r) => {
        const next = cards[r + 1];
        if (!next) return;
        const trigger = {
          trigger: next,
          start: 'top bottom',
          end: 'top 96px',
          scrub: true,
        };
        const inner = n.querySelector('.wkc-in');
        const dim = n.querySelector('.wkc-dim');
        if (inner) gsap.to(inner, { scale: 0.93, ease: 'none', scrollTrigger: trigger });
        if (dim) gsap.to(dim, { opacity: 0.55, ease: 'none', scrollTrigger: trigger });
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section className="works" id="works" aria-labelledby="works-h">
      <div className="wrap">
        <div className="shead">
          <h2 className="h2" id="works-h">
            <span className="ln">
              <span>
                Selected work<sup>(8)</sup>
              </span>
            </span>
          </h2>
          <div className="r rv">
            <p>
              Machine learning models, deep learning classifiers, and a RAG system built from real
              datasets.
            </p>
            <Link className="tl" to="/works/">
              All 8 projects
            </Link>
          </div>
        </div>
        <div className="wks" data-wks>
          {SELECTED_WORKS.map(w => (
            <article className="wkc" key={w.slug}>
              <div className="wkc-in">
                <div className="wkc-tx">
                  <div className="wkc-top mono tn">
                    <span>{w.num}</span>
                    <span>{w.type}</span>
                  </div>
                  <div>
                    <h3>{w.title}</h3>
                    <p className="mono wkc-sec">{w.sub}</p>
                    <p className="wkc-desc">{w.desc}</p>
                    <ul className="wkc-tags">
                      {w.tags.map(t => (
                        <li key={t}>{t}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="wkc-bot">
                    <div className="wkc-res">
                      <b className="tn">{w.metric}</b>
                      <span className="mono">{w.metricLabel}</span>
                    </div>
                    <Link className="btn sm" to={`/works/${w.slug}/`}>
                      <span>View project</span>
                      <DoubleArrow />
                    </Link>
                  </div>
                </div>
                <Link
                  className="wkc-img"
                  to={`/works/${w.slug}/`}
                  data-cur="View project"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img src={w.image} alt={w.title} loading="lazy" />
                </Link>
                <span className="wkc-dim" aria-hidden="true" />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
