import type { BpuCategory, LangCode, ProjectCategory } from "./types";

export interface Dictionary {
  brand: {
    name: string;
    tagline: string;
    subline: string;
  };
  nav: {
    home: string;
    estimator: string;
    catalog: string;
    services: string;
    projects: string;
    contact: string;
    ctaQuote: string;
    savedQuotes: string;
    menu: string;
    close: string;
  };
  categories: Record<BpuCategory, { title: string; short: string; desc: string }>;
  projectCategories: Record<ProjectCategory | "all", string>;
  home: {
    badge: string;
    heroTitle: string;
    heroTitleHighlight: string;
    heroSubtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    ctaCatalog: string;
    trustItems: string[];
    kpiProjects: string;
    kpiConcrete: string;
    kpiSatisfaction: string;
    kpiEngineers: string;
    servicesEyebrow: string;
    servicesTitle: string;
    servicesSubtitle: string;
    servicesViewAll: string;
    simulatorBannerEyebrow: string;
    simulatorBannerTitle: string;
    simulatorBannerText: string;
    simulatorBannerPoints: string[];
    simulatorBannerCta: string;
    projectsEyebrow: string;
    projectsTitle: string;
    projectsSubtitle: string;
    projectsViewAll: string;
    catalogPreviewEyebrow: string;
    catalogPreviewTitle: string;
    catalogPreviewSubtitle: string;
    catalogPreviewCta: string;
    ctaBandTitle: string;
    ctaBandText: string;
    ctaBandBtn1: string;
    ctaBandBtn2: string;
  };
  estimator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    presetsLabel: string;
    presetVilla: string;
    presetBuilding: string;
    presetVrd: string;
    presetZero: string;
    projectInfoTitle: string;
    projectTitleLabel: string;
    projectTitlePlaceholder: string;
    clientNameLabel: string;
    clientNamePlaceholder: string;
    clientEmailLabel: string;
    clientPhoneLabel: string;
    locationLabel: string;
    locationPlaceholder: string;
    surfaceLabel: string;
    notesLabel: string;
    notesPlaceholder: string;
    currencyLabel: string;
    tvaLabel: string;
    addCustomLine: string;
    addFromCatalog: string;
    resetDefaults: string;
    colCode: string;
    colDesignation: string;
    colUnit: string;
    colQty: string;
    colUnitPrice: string;
    colSubtotal: string;
    editedBadge: string;
    resetPriceTitle: string;
    removeLineTitle: string;
    activeItemsCount: string;
    phaseSubtotal: string;
    summaryTitle: string;
    summaryRef: string;
    summaryDistribution: string;
    summaryTotalHt: string;
    summaryTva: string;
    summaryTotalTtc: string;
    summaryCostPerM2: string;
    summaryNoSurface: string;
    saveQuoteBtn: string;
    savingBtn: string;
    printQuoteBtn: string;
    exportCsvBtn: string;
    requestStudyBtn: string;
    savedToast: string;
    saveErrorToast: string;
    validationNoItems: string;
    validationMissingFields: string;
    savedQuotesTab: string;
    calculatorTab: string;
    savedQuotesTitle: string;
    savedQuotesEmpty: string;
    loadQuoteBtn: string;
    openPrintViewBtn: string;
    deleteQuoteBtn: string;
    customModalTitle: string;
    customLabel: string;
    customCategory: string;
    customUnit: string;
    customQty: string;
    customPrice: string;
    addBtn: string;
    cancelBtn: string;
    catalogPickerTitle: string;
    catalogPickerSearch: string;
    addedLineToast: string;
    printHeaderTitle: string;
    printIssuedOn: string;
    printValidity: string;
    printValidityValue: string;
    printClientBlock: string;
    printProjectBlock: string;
    printSignatureClient: string;
    printSignatureCompany: string;
    printDisclaimer: string;
    rateNote: string;
    filterAllPhases: string;
    onlyActiveToggle: string;
    toggleUnitHint: string;
  };
  catalog: {
    eyebrow: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    allCategories: string;
    addMaterialBtn: string;
    colCode: string;
    colMaterial: string;
    colNorm: string;
    colUnit: string;
    colPriceHt: string;
    colTrend: string;
    colAction: string;
    trendUp: string;
    trendDown: string;
    trendStable: string;
    addToDevis: string;
    addedToDevis: string;
    goToDevis: string;
    editPrice: string;
    savePrice: string;
    totalRefs: string;
    priceUpdatedToast: string;
    materialCreatedToast: string;
    noResults: string;
    modalTitle: string;
    fieldCode: string;
    fieldCategory: string;
    fieldNameFr: string;
    fieldNameAr: string;
    fieldNameEn: string;
    fieldSpec: string;
    fieldUnit: string;
    fieldPriceMad: string;
    fieldNorm: string;
    fieldNote: string;
    disclaimer: string;
  };
  services: {
    eyebrow: string;
    title: string;
    subtitle: string;
    processTitle: string;
    processSubtitle: string;
    deliverablesLabel: string;
    normsLabel: string;
    requestServiceCta: string;
    estimateCta: string;
    items: Array<{
      key: string;
      code: string;
      title: string;
      subtitle: string;
      description: string;
      deliverables: string[];
      norms: string;
      turnaround: string;
    }>;
    steps: Array<{
      num: string;
      title: string;
      desc: string;
    }>;
  };
  projects: {
    eyebrow: string;
    title: string;
    subtitle: string;
    surfaceLabel: string;
    budgetLabel: string;
    durationLabel: string;
    monthsUnit: string;
    yearLabel: string;
    concreteLabel: string;
    steelLabel: string;
    scopeLabel: string;
    clientLabel: string;
    viewDetails: string;
    closeModal: string;
    estimateSimilar: string;
    noProjects: string;
    totalSurfaceKpi: string;
    totalConcreteKpi: string;
    avgDurationKpi: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    formTitle: string;
    fullName: string;
    company: string;
    email: string;
    phone: string;
    serviceType: string;
    location: string;
    surface: string;
    budget: string;
    linkedQuote: string;
    message: string;
    messagePlaceholder: string;
    uploadTitle: string;
    uploadHint: string;
    uploadBrowse: string;
    uploadAccepted: string;
    uploadRemove: string;
    uploadTooLarge: string;
    uploadInvalidType: string;
    submitBtn: string;
    submittingBtn: string;
    successTitle: string;
    successBody: string;
    successRef: string;
    sendAnother: string;
    downloadPlan: string;
    recentTitle: string;
    recentEmpty: string;
    officeTitle: string;
    officeAddress: string;
    officeHours: string;
    officePhone: string;
    officeEmail: string;
    serviceOptions: Record<string, string>;
    statusLabels: Record<string, string>;
  };
  footer: {
    description: string;
    navTitle: string;
    servicesTitle: string;
    contactTitle: string;
    certifications: string;
    rights: string;
  };
  quoteView: {
    backToEstimator: string;
    printPdf: string;
    requestStudy: string;
    notFound: string;
    reference: string;
    statusDraft: string;
  };
}

export const DICTIONARIES: Record<LangCode, Dictionary> = {
  fr: {
    brand: {
      name: "CityMaker",
      tagline: "Génie Civil & Ingénierie BTP",
      subline: "Bureau d'Études • Entreprise Générale • Chiffrage BPU",
    },
    nav: {
      home: "Accueil",
      estimator: "Devis & Prix",
      catalog: "Catalogue BPU",
      services: "Nos Services",
      projects: "Réalisations",
      contact: "Contact",
      ctaQuote: "Calculer mon devis",
      savedQuotes: "Mes devis",
      menu: "Menu",
      close: "Fermer",
    },
    categories: {
      terrassement: {
        title: "Terrassement & Fondations",
        short: "Terrassement",
        desc: "Déblai/remblai, béton de propreté, semelles BA et préparation d'assise.",
      },
      gros_oeuvre: {
        title: "Gros Œuvre",
        short: "Gros Œuvre",
        desc: "Béton armé poteaux/poutres/dalles, ferraillage HA, maçonnerie et étanchéité.",
      },
      second_oeuvre: {
        title: "Second Œuvre & Finitions",
        short: "Second Œuvre",
        desc: "Enduit, plâtre, carrelage, peinture, plomberie, électricité et menuiserie.",
      },
      vrd: {
        title: "VRD (Voirie & Réseaux Divers)",
        short: "VRD",
        desc: "Terrassement voirie, assainissement, enrobé bitumineux, bordures et regards.",
      },
      materials: {
        title: "Matériaux Standards BPU",
        short: "Matériaux",
        desc: "Ciment CPJ, acier HA FeE500, gravier, sable, briques et béton prêt à l'emploi.",
      },
    },
    projectCategories: {
      all: "Tous les projets",
      residential: "Résidentiel",
      commercial: "Commercial & Tertiaire",
      infrastructure: "Infrastructure & Routes",
      industrial: "Industriel & Logistique",
    },
    home: {
      badge: "Ingénierie BTP certifiée • Normes NM / RPS 2011 / BAEL",
      heroTitle: "Construisez avec précision,",
      heroTitleHighlight: "estimez vos projets BTP instantanément.",
      heroSubtitle:
        "CityMaker accompagne maîtres d'ouvrage, architectes et entreprises dans la conception, l'exécution et le chiffrage détaillé des ouvrages de génie civil, bâtiments et infrastructures VRD.",
      ctaPrimary: "Calculer mon devis",
      ctaSecondary: "Demander une étude",
      ctaCatalog: "Consulter le BPU",
      trustItems: [
        "Devis HT / TVA 20% / TTC en temps réel",
        "Conversion MAD / EUR / USD",
        "Export imprimable & PDF professionnel",
        "Dépôt de plans PDF / DWG",
      ],
      kpiProjects: "Projets livrés",
      kpiConcrete: "Tonnes de béton coulées",
      kpiSatisfaction: "Satisfaction clients",
      kpiEngineers: "Ingénieurs & techniciens",
      servicesEyebrow: "Domaines d'intervention",
      servicesTitle: "Une maîtrise complète de la chaîne BTP",
      servicesSubtitle:
        "De l'étude géotechnique et béton armé jusqu'à la livraison clé en main et les infrastructures VRD.",
      servicesViewAll: "Découvrir tous nos services",
      simulatorBannerEyebrow: "Outil Métier — Simulateur BTP",
      simulatorBannerTitle: "Chiffrez votre projet lot par lot sans rechargement",
      simulatorBannerText:
        "Sélectionnez vos phases de construction, ajustez les quantités et modifiez les prix unitaires selon votre marché. Obtenez instantanément un bordereau quantitatif et estimatif (BQE) sauvegardé et imprimable.",
      simulatorBannerPoints: [
        "Terrassement, Gros Œuvre, Second Œuvre & VRD pré-paramétrés",
        "Prix unitaires réalistes 100% éditables et lignes personnalisées",
        "Calcul automatique du ratio coût / m² et ventilation par lot",
        "Sauvegarde en base de données, export CSV et impression Devis",
      ],
      simulatorBannerCta: "Ouvrir le simulateur de prix",
      projectsEyebrow: "Réalisations sélectionnées",
      projectsTitle: "Ouvrages livrés sur l'ensemble du territoire",
      projectsSubtitle:
        "Bâtiments résidentiels, tours tertiaires, plateformes industrielles, viaducs et voiries urbaines.",
      projectsViewAll: "Voir tout le portfolio",
      catalogPreviewEyebrow: "Base de données BPU 2026",
      catalogPreviewTitle: "Tarifs indicatifs des matériaux de construction",
      catalogPreviewSubtitle:
        "Prix unitaires HT actualisés du marché BTP — ajoutez n'importe quel matériau directement dans votre devis.",
      catalogPreviewCta: "Explorer le catalogue complet",
      ctaBandTitle: "Vous avez des plans architecturaux (PDF / DWG) ?",
      ctaBandText:
        "Transmettez votre dossier à notre bureau d'études pour un métré précis, un calcul béton armé et une proposition financière détaillée sous 48h.",
      ctaBandBtn1: "Transmettre mes plans",
      ctaBandBtn2: "Simuler un budget",
    },
    estimator: {
      eyebrow: "Simulateur de Prix / Devis BTP",
      title: "Estimateur Interactif de Coûts de Construction",
      subtitle:
        "Ajustez vos quantités et prix unitaires HT en temps réel. Basculez instantanément entre MAD, EUR et USD puis sauvegardez ou imprimez votre devis officiel.",
      presetsLabel: "Modèles rapides :",
      presetVilla: "Villa R+1 (320 m²)",
      presetBuilding: "Immeuble R+4 (1 400 m²)",
      presetVrd: "Lotissement VRD (2 500 m²)",
      presetZero: "Réinitialiser à 0",
      projectInfoTitle: "Informations du projet & maître d'ouvrage",
      projectTitleLabel: "Intitulé du projet",
      projectTitlePlaceholder: "Ex. Construction Villa R+1 — Lot 14",
      clientNameLabel: "Client / Maître d'ouvrage",
      clientNamePlaceholder: "Nom complet ou société",
      clientEmailLabel: "Email",
      clientPhoneLabel: "Téléphone",
      locationLabel: "Ville / Chantier",
      locationPlaceholder: "Casablanca, Rabat, Tanger...",
      surfaceLabel: "Surface construite (m²)",
      notesLabel: "Observations techniques / Hypothèses",
      notesPlaceholder: "Conditions d'accès chantier, nature du sol, délai souhaité...",
      currencyLabel: "Devise",
      tvaLabel: "TVA (%)",
      addCustomLine: "Ligne libre",
      addFromCatalog: "Ajouter du BPU",
      resetDefaults: "Prix par défaut",
      colCode: "Code",
      colDesignation: "Désignation des ouvrages",
      colUnit: "Unité",
      colQty: "Quantité",
      colUnitPrice: "P.U. HT",
      colSubtotal: "Total HT",
      editedBadge: "Modifié",
      resetPriceTitle: "Rétablir le prix BPU par défaut",
      removeLineTitle: "Retirer cette ligne",
      activeItemsCount: "postes actifs",
      phaseSubtotal: "Sous-total lot HT",
      summaryTitle: "Récapitulatif du Devis",
      summaryRef: "Estimation provisoire",
      summaryDistribution: "Répartition par phase",
      summaryTotalHt: "Total Général HT",
      summaryTva: "TVA",
      summaryTotalTtc: "Total Général TTC",
      summaryCostPerM2: "Ratio estimatif au m² TTC",
      summaryNoSurface: "Indiquez la surface pour le ratio/m²",
      saveQuoteBtn: "Enregistrer le devis",
      savingBtn: "Enregistrement...",
      printQuoteBtn: "Exporter / Imprimer PDF",
      exportCsvBtn: "Exporter CSV",
      requestStudyBtn: "Demander une étude officielle",
      savedToast: "Devis enregistré avec succès sous la référence",
      saveErrorToast: "Impossible d'enregistrer le devis. Vérifiez les champs.",
      validationNoItems: "Saisissez au moins une quantité supérieure à 0.",
      validationMissingFields: "Renseignez l'intitulé du projet et le nom du client.",
      savedQuotesTab: "Devis enregistrés",
      calculatorTab: "Simulateur actif",
      savedQuotesTitle: "Historique des devis enregistrés (PostgreSQL)",
      savedQuotesEmpty: "Aucun devis enregistré pour le moment.",
      loadQuoteBtn: "Charger dans le simulateur",
      openPrintViewBtn: "Fiche Devis",
      deleteQuoteBtn: "Supprimer",
      customModalTitle: "Ajouter un poste personnalisé",
      customLabel: "Désignation de l'ouvrage ou matériau",
      customCategory: "Phase / Lot",
      customUnit: "Unité",
      customQty: "Quantité",
      customPrice: "Prix unitaire HT",
      addBtn: "Ajouter au devis",
      cancelBtn: "Annuler",
      catalogPickerTitle: "Importer depuis le Catalogue BPU",
      catalogPickerSearch: "Rechercher ciment, acier, béton, grave...",
      addedLineToast: "Article ajouté au devis",
      printHeaderTitle: "DEVIS ESTIMATIF & QUANTITATIF (BQE)",
      printIssuedOn: "Édité le",
      printValidity: "Validité",
      printValidityValue: "30 jours",
      printClientBlock: "Maître d'Ouvrage / Client",
      printProjectBlock: "Identification du Projet",
      printSignatureClient: "Bon pour accord — Le Client",
      printSignatureCompany: "Visa Bureau d'Études — CityMaker",
      printDisclaimer:
        "Ce devis estimatif est établi sur la base des prix unitaires indicatifs HT du bordereau BPU CityMaker. Un métré définitif sur plans d'exécution béton armé (BA) et étude géotechnique confirmera le montant contractuel.",
      rateNote: "Taux indicatifs : 1 EUR = 10,85 MAD • 1 USD = 10,00 MAD",
      filterAllPhases: "Toutes les phases",
      onlyActiveToggle: "Postes chiffrés uniquement",
      toggleUnitHint: "Basculer kg ↔ tonne",
    },
    catalog: {
      eyebrow: "Bordereau des Prix Unitaires (BPU)",
      title: "Catalogue des Matériaux & Tarifs BTP",
      subtitle:
        "Base de données actualisée des matériaux de construction et ouvrages élémentaires avec normes techniques, unités et prix de référence éditables.",
      searchPlaceholder: "Rechercher par code, matériau, norme (ex. CPJ 45, FeE500, B25)...",
      allCategories: "Toutes catégories",
      addMaterialBtn: "Nouvel article BPU",
      colCode: "Code",
      colMaterial: "Matériau / Ouvrage & Spécifications",
      colNorm: "Norme / Classe",
      colUnit: "Unité",
      colPriceHt: "Prix HT",
      colTrend: "Marché",
      colAction: "Actions",
      trendUp: "Hausse",
      trendDown: "Baisse",
      trendStable: "Stable",
      addToDevis: "+ Devis",
      addedToDevis: "Ajouté",
      goToDevis: "Voir le simulateur",
      editPrice: "Modifier le prix",
      savePrice: "Enregistrer",
      totalRefs: "références BPU",
      priceUpdatedToast: "Prix BPU mis à jour dans la base de données",
      materialCreatedToast: "Nouvel article ajouté au catalogue BPU",
      noResults: "Aucun matériau ne correspond à votre recherche.",
      modalTitle: "Ajouter une référence au Catalogue BPU",
      fieldCode: "Code BPU (ex. MAT-11)",
      fieldCategory: "Catégorie",
      fieldNameFr: "Désignation (Français)",
      fieldNameAr: "Désignation (Arabe)",
      fieldNameEn: "Désignation (Anglais)",
      fieldSpec: "Spécifications techniques",
      fieldUnit: "Unité",
      fieldPriceMad: "Prix unitaire par défaut (MAD HT)",
      fieldNorm: "Norme / Dosage",
      fieldNote: "Conditionnement / Note fournisseur",
      disclaimer:
        "Les prix indiqués s'entendent Hors Taxes (HT) à titre indicatif marché 2026 et sont directement modifiables par les ingénieurs pour refléter les cours régionaux.",
    },
    services: {
      eyebrow: "Bureau d'Études & Exécution",
      title: "Nos Services & Études Techniques",
      subtitle:
        "Une équipe pluridisciplinaire d'ingénieurs génie civil, architectes, géomètres-topographes et conducteurs de travaux dédiée à la performance de vos ouvrages.",
      processTitle: "Méthodologie d'ingénierie CityMaker",
      processSubtitle: "Un pilotage structuré en 4 jalons garantissant qualité, sécurité et respect des coûts.",
      deliverablesLabel: "Livrables clés",
      normsLabel: "Référentiel",
      requestServiceCta: "Demander cette étude",
      estimateCta: "Chiffrer un projet",
      items: [
        {
          key: "architecture",
          code: "SRV-01",
          title: "Architecture & Plans d'Exécution",
          subtitle: "Conception spatiale, permis de construire & BIM",
          description:
            "Élaboration complète des plans architecturaux (APS, APD, autorisation de bâtir) et maquettes numériques BIM optimisant surfaces utiles, lumière naturelle et performance thermique.",
          deliverables: [
            "Esquisses 3D & dossiers APS / APD",
            "Plans d'autorisation et façades cotées",
            "Cahiers de détails techniques & finitions",
            "Maquette BIM Revit / IFC coordonnée",
          ],
          norms: "RGC / RTCM Thermique",
          turnaround: "2 à 4 semaines",
        },
        {
          key: "beton_arme",
          code: "SRV-02",
          title: "Étude de Béton Armé & Structure",
          subtitle: "Dimensionnement statique, parasismique & plans de coffrage",
          description:
            "Modélisation aux éléments finis et calcul de structures béton armé, précontraint ou charpente métallique avec optimisation des ratios d'acier et conformité parasismique.",
          deliverables: [
            "Notes de calcul statique & sismique",
            "Plans de fondations, coffrage et ferraillage",
            "Nomenclatures d'aciers & métrés avant-métré",
            "Visa technique et suivi bureau de contrôle",
          ],
          norms: "BAEL 91 / Eurocode 2 / RPS 2011",
          turnaround: "10 à 20 jours",
        },
        {
          key: "suivi_chantier",
          code: "SRV-03",
          title: "Suivi & Pilotage de Chantier (OPC)",
          subtitle: "Direction d'exécution, planning, qualité & sécurité HSE",
          description:
            "Coordination quotidienne de tous les corps d'état, contrôle de conformité des bétons et aciers, gestion des attachements financiers et réceptions provisoire et définitive.",
          deliverables: [
            "Planning directeur MS Project / Primavera",
            "Comptes-rendus hebdomadaires & PV réception",
            "Contrôle qualité laboratoires (écrasement béton)",
            "Vérification des décomptes et situations",
          ],
          norms: "CCAG-T / ISO 9001 & HSE",
          turnaround: "Durée du chantier",
        },
        {
          key: "topographie",
          code: "SRV-04",
          title: "Topographie & Implantation",
          subtitle: "Levés GNSS, station totale, cubatures & plans de récolement",
          description:
            "Prestations topographiques de haute précision pour implantations d'ouvrages, levés altimétriques, calculs de cubatures déblai/remblai et auscultation de structures.",
          deliverables: [
            "Plan coté & courbes de niveau DWG",
            "Implantation axes, chaises & niveaux NGM",
            "Calcul certifié des cubatures terrassement",
            "Plans de récolement réseaux et ouvrages",
          ],
          norms: "IGT / Réseau géodésique",
          turnaround: "3 à 7 jours",
        },
        {
          key: "genie_civil",
          code: "SRV-05",
          title: "Génie Civil, VRD & Ouvrages d'Art",
          subtitle: "Ponts, murs de soutènement, voiries & assainissement",
          description:
            "Conception et réalisation d'infrastructures lourdes : viaducs, dalots hydrauliques, bassins d'orage, réseaux d'eau potable et d'assainissement, routes et plateformes industrielles.",
          deliverables: [
            "Tracé en plan, profils en long et en travers",
            "Notes hydrauliques & dimensionnement chaussées",
            "Études de murs de soutènement et pieux",
            "Bordereaux BPU & DCE d'appel d'offres",
          ],
          norms: "CPC / Fascicules 62-65 / GMTR",
          turnaround: "3 à 6 semaines",
        },
      ],
      steps: [
        {
          num: "01",
          title: "Diagnostic & Données d'entrée",
          desc: "Analyse du site, levé topographique, rapport géotechnique et cahier des charges.",
        },
        {
          num: "02",
          title: "Modélisation & Calculs",
          desc: "Dimensionnement structurel, optimisation matériaux et estimation BPU détaillée.",
        },
        {
          num: "03",
          title: "Plans d'Exécution (PE)",
          desc: "Production des plans BA, VRD et détails visés prêts pour le démarrage chantier.",
        },
        {
          num: "04",
          title: "Exécution & Réception",
          desc: "Suivi rigoureux des travaux, essais laboratoire et livraison clé en main conforme.",
        },
      ],
    },
    projects: {
      eyebrow: "Portfolio & Références",
      title: "Nos Réalisations en Génie Civil & BTP",
      subtitle:
        "Découvrez une sélection d'ouvrages exécutés avec nos engagements de qualité structurelle, transparence budgétaire et respect des délais.",
      surfaceLabel: "Surface",
      budgetLabel: "Budget HT",
      durationLabel: "Délai",
      monthsUnit: "mois",
      yearLabel: "Livraison",
      concreteLabel: "Béton coulé",
      steelLabel: "Acier HA",
      scopeLabel: "Consistance des travaux",
      clientLabel: "Maître d'ouvrage",
      viewDetails: "Fiche technique",
      closeModal: "Fermer",
      estimateSimilar: "Estimer un projet similaire",
      noProjects: "Aucun projet dans cette catégorie.",
      totalSurfaceKpi: "Surface cumulée",
      totalConcreteKpi: "Volume béton coulé",
      avgDurationKpi: "Délai moyen",
    },
    contact: {
      eyebrow: "Contact & Demande d'Étude",
      title: "Parlez-nous de votre projet BTP",
      subtitle:
        "Déposez vos plans (PDF, DWG, DXF ou images) et recevez une étude technique personnalisée ainsi qu'un devis détaillé validé par nos ingénieurs.",
      formTitle: "Formulaire de demande d'étude & dépôt de plans",
      fullName: "Nom complet *",
      company: "Société / Organisme",
      email: "Adresse email *",
      phone: "Téléphone *",
      serviceType: "Type de prestation *",
      location: "Localisation du chantier",
      surface: "Surface estimée (m²)",
      budget: "Budget indicatif (MAD)",
      linkedQuote: "Réf. devis simulateur (optionnel)",
      message: "Description technique du projet *",
      messagePlaceholder:
        "Précisez la nature du projet (R+n, villa, hangar, VRD), l'état d'avancement (terrain nu, plans archi disponibles), la localisation et les délais souhaités...",
      uploadTitle: "Joindre vos plans ou CCTP (optionnel)",
      uploadHint: "Glissez-déposez votre fichier ici ou",
      uploadBrowse: "parcourir",
      uploadAccepted: "Formats acceptés : PDF, DWG, DXF, PNG, JPG — Max 15 Mo",
      uploadRemove: "Retirer",
      uploadTooLarge: "Le fichier dépasse la taille maximale autorisée de 15 Mo.",
      uploadInvalidType: "Format non pris en charge. Utilisez PDF, DWG, DXF, PNG ou JPG.",
      submitBtn: "Envoyer ma demande d'étude",
      submittingBtn: "Envoi en cours...",
      successTitle: "Demande d'étude enregistrée",
      successBody:
        "Merci. Votre dossier technique et votre pièce jointe ont bien été enregistrés. Un ingénieur CityMaker vous contactera sous 24 à 48h ouvrées.",
      successRef: "Référence dossier",
      sendAnother: "Nouvelle demande",
      downloadPlan: "Télécharger le plan joint",
      recentTitle: "Dernières demandes enregistrées",
      recentEmpty: "Aucune demande soumise pour l'instant.",
      officeTitle: "Siège & Bureau d'Études",
      officeAddress: "148 Boulevard d'Anfa, Quartier Racine, 20100 Casablanca, Maroc",
      officeHours: "Lun – Ven : 08h30 – 18h00 • Sam : 09h00 – 13h00",
      officePhone: "+212 5 22 48 90 15",
      officeEmail: "ingenierie@citymaker-btp.ma",
      serviceOptions: {
        devis_global: "Devis global & Entreprise générale (TCE)",
        architecture: "Architecture & Plans d'exécution",
        beton_arme: "Étude de Béton Armé & Structure",
        suivi_chantier: "Suivi & Pilotage de Chantier (OPC)",
        topographie: "Topographie & Implantation",
        genie_civil: "Génie Civil, VRD & Ouvrages d'art",
      },
      statusLabels: {
        new: "Reçue",
        in_review: "En étude",
        quoted: "Chiffrée",
      },
    },
    footer: {
      description:
        "Plateforme d'ingénierie civile, chiffrage BTP et réalisation d'ouvrages. Précision technique, transparence des prix unitaires et maîtrise d'exécution.",
      navTitle: "Navigation",
      servicesTitle: "Expertises BTP",
      contactTitle: "Coordonnées",
      certifications: "Qualifié Ministère de l'Équipement • Conformité RPS 2011 • ISO 9001",
      rights: "Tous droits réservés.",
    },
    quoteView: {
      backToEstimator: "Retour au simulateur",
      printPdf: "Imprimer / Enregistrer en PDF",
      requestStudy: "Joindre à une demande d'étude",
      notFound: "Devis introuvable.",
      reference: "Référence",
      statusDraft: "Devis Estimatif BQE",
    },
  },

  ar: {
    brand: {
      name: "CityMaker",
      tagline: "الهندسة المدنية والأشغال العمومية",
      subline: "مكتب دراسات • مقاولة عامة • تقدير تكاليف البناء",
    },
    nav: {
      home: "الرئيسية",
      estimator: "حاسبة التكلفة",
      catalog: "دليل الأسعار BPU",
      services: "خدماتنا",
      projects: "إنجازاتنا",
      contact: "اتصل بنا",
      ctaQuote: "احسب تكلفة مشروعك",
      savedQuotes: "عروض الأسعار",
      menu: "القائمة",
      close: "إغلاق",
    },
    categories: {
      terrassement: {
        title: "أعمال الحفر والأساسات",
        short: "الحفر والأساسات",
        desc: "الحفر والردم، خرسانة النظافة، القواعد المسلحة وتهيئة الأرضية.",
      },
      gros_oeuvre: {
        title: "الأشغال الكبرى والهيكل",
        short: "الأشغال الكبرى",
        desc: "الخرسانة المسلحة للأعمدة والكمرات والبلاطات، حديد التسليح، البناء والعزل.",
      },
      second_oeuvre: {
        title: "التشطيبات والأشغال الثانوية",
        short: "التشطيبات",
        desc: "التلييس والجبس، التبليط، الصباغة، السباكة، الكهرباء ونجارة الألمنيوم.",
      },
      vrd: {
        title: "الطرق والشبكات المختلفة (VRD)",
        short: "الطرق والشبكات",
        desc: "تسوية الطرق، شبكات الصرف الصحي، التزفيت الساخن، الأرصفة وغرف التفتيش.",
      },
      materials: {
        title: "مواد البناء القياسية (BPU)",
        short: "مواد البناء",
        desc: "الإسمنت CPJ، حديد التسليح FeE500، الحصى، الرمل، الآجر والخرسانة الجاهزة.",
      },
    },
    projectCategories: {
      all: "جميع المشاريع",
      residential: "سكني",
      commercial: "تجاري وإداري",
      infrastructure: "بنية تحتية وطرق",
      industrial: "صناعي ولوجستي",
    },
    home: {
      badge: "هندسة مدنية معتمدة • معايير NM / RPS 2011 / BAEL",
      heroTitle: "ابنِ بدقة هندسية عالية،",
      heroTitleHighlight: "وقدّر تكلفة مشروعك فوراً.",
      heroSubtitle:
        "تواكب CityMaker المقاولين والمهندسين والمعماريين وأصحاب المشاريع في تصميم وتنفيذ وحساب التكلفة التفصيلية لمشاريع الهندسة المدنية والبناء والبنية التحتية والطرق.",
      ctaPrimary: "احسب تكلفة مشروعك",
      ctaSecondary: "اطلب دراسة تقنية",
      ctaCatalog: "تصفح دليل الأسعار",
      trustItems: [
        "تفصيل فوري HT / ضريبة 20% / TTC",
        "تحويل فوري بين MAD / EUR / USD",
        "تصدير وطباعة عرض السعر PDF",
        "رفع المخططات بصيغة PDF / DWG",
      ],
      kpiProjects: "مشروع منجز",
      kpiConcrete: "طن من الخرسانة المصبوبة",
      kpiSatisfaction: "نسبة رضا العملاء",
      kpiEngineers: "مهندس وتقني متخصص",
      servicesEyebrow: "مجالات التدخل",
      servicesTitle: "تحكم شامل في جميع مراحل البناء والأشغال العمومية",
      servicesSubtitle:
        "من الدراسات التقنية وحساب الخرسانة المسلحة حتى التسليم المفتاح باليد وتهيئة الشبكات والطرق.",
      servicesViewAll: "اكتشف جميع خدماتنا",
      simulatorBannerEyebrow: "أداة احترافية — محاكي أسعار البناء",
      simulatorBannerTitle: "قدّر ميزانية مشروعك مرحلة بمرحلة وبشكل لحظي",
      simulatorBannerText:
        "اختر مراحل البناء، أدخل الكميات وعدّل أسعار الوحدة وفق أسعار السوق. احصل فوراً على جدول كميات وأسعار تفصيلي قابل للحفظ والطباعة.",
      simulatorBannerPoints: [
        "الحفر، الأشغال الكبرى، التشطيبات والطرق VRD جاهزة للاستخدام",
        "أسعار وحدة واقعية قابلة للتعديل بنسبة 100% مع بنود مخصصة",
        "حساب تلقائي لتكلفة المتر المربع وتوزيع الميزانية حسب المرحلة",
        "حفظ في قاعدة البيانات، تصدير CSV وطباعة عرض السعر الرسمي",
      ],
      simulatorBannerCta: "افتح محاكي الأسعار الآن",
      projectsEyebrow: "مختارات من إنجازاتنا",
      projectsTitle: "مشاريع ومنشآت منجزة بأعلى معايير الجودة",
      projectsSubtitle:
        "مجمعات سكنية، أبراج أعمال، منصات صناعية، جسور طرقية وشوارع حضرية متكاملة.",
      projectsViewAll: "عرض جميع المشاريع",
      catalogPreviewEyebrow: "قاعدة بيانات الأسعار BPU 2026",
      catalogPreviewTitle: "الأسعار المرجعية لمواد البناء الأساسية",
      catalogPreviewSubtitle:
        "أسعار وحدة محدثة دون احتساب الضريبة — يمكنك إضافة أي مادة مباشرة إلى عرض السعر الخاص بك.",
      catalogPreviewCta: "تصفح الدليل الكامل",
      ctaBandTitle: "هل لديك مخططات معمارية جاهزة (PDF / DWG)؟",
      ctaBandText:
        "أرسل ملفك إلى مكتب الدراسات لدينا للحصول على حصر كميات دقيق ودراسة خرسانة مسلحة وعرض مالي مفصل خلال 48 ساعة.",
      ctaBandBtn1: "أرسل مخططاتك الآن",
      ctaBandBtn2: "ابدأ محاكاة التكلفة",
    },
    estimator: {
      eyebrow: "محاكي الأسعار / عرض سعر البناء",
      title: "الحاسبة التفاعلية لتكاليف البناء والهندسة المدنية",
      subtitle:
        "أدخل الكميات وعدّل أسعار الوحدة دون ضريبة بشكل فوري. بدّل بين الدرهم واليورو والدولار ثم احفظ أو اطبع جدول الكميات والأسعار.",
      presetsLabel: "نماذج جاهزة:",
      presetVilla: "فيلا R+1 (320 م²)",
      presetBuilding: "عمارة R+4 (1,400 م²)",
      presetVrd: "تهيئة طرق VRD (2,500 م²)",
      presetZero: "تصفير الكميات",
      projectInfoTitle: "بيانات المشروع وصاحب الطلب",
      projectTitleLabel: "اسم المشروع",
      projectTitlePlaceholder: "مثال: بناء فيلا عصرية R+1",
      clientNameLabel: "اسم العميل / الشركة",
      clientNamePlaceholder: "الاسم الكامل أو اسم المقاولة",
      clientEmailLabel: "البريد الإلكتروني",
      clientPhoneLabel: "رقم الهاتف",
      locationLabel: "المدينة / موقع الورش",
      locationPlaceholder: "الدار البيضاء، الرباط، طنجة...",
      surfaceLabel: "المساحة المبنية (م²)",
      notesLabel: "ملاحظات تقنية / فرضيات",
      notesPlaceholder: "طبيعة التربة، ظروف الولوج للورش، المدة المرغوبة...",
      currencyLabel: "العملة",
      tvaLabel: "الضريبة (%)",
      addCustomLine: "بند مخصص",
      addFromCatalog: "إضافة من الدليل",
      resetDefaults: "الأسعار الافتراضية",
      colCode: "الرمز",
      colDesignation: "تعيين الأشغال والمواد",
      colUnit: "الوحدة",
      colQty: "الكمية",
      colUnitPrice: "سعر الوحدة HT",
      colSubtotal: "المجموع HT",
      editedBadge: "معدّل",
      resetPriceTitle: "استعادة السعر الافتراضي",
      removeLineTitle: "حذف هذا البند",
      activeItemsCount: "بنود نشطة",
      phaseSubtotal: "المجموع الفرعي للمرحلة HT",
      summaryTitle: "ملخص عرض السعر",
      summaryRef: "تقدير أولي",
      summaryDistribution: "توزيع التكلفة حسب المرحلة",
      summaryTotalHt: "المجموع قبل الضريبة (HT)",
      summaryTva: "الضريبة على القيمة المضافة",
      summaryTotalTtc: "المجموع الإجمالي (TTC)",
      summaryCostPerM2: "التكلفة التقديرية للمتر المربع",
      summaryNoSurface: "أدخل المساحة لحساب تكلفة المتر المربع",
      saveQuoteBtn: "حفظ عرض السعر",
      savingBtn: "جاري الحفظ...",
      printQuoteBtn: "طباعة / تصدير PDF",
      exportCsvBtn: "تصدير CSV",
      requestStudyBtn: "طلب دراسة رسمية",
      savedToast: "تم حفظ عرض السعر بنجاح تحت المرجع",
      saveErrorToast: "تعذر حفظ عرض السعر. يرجى التحقق من البيانات.",
      validationNoItems: "يرجى إدخال كمية واحدة على الأقل أكبر من 0.",
      validationMissingFields: "يرجى إدخال اسم المشروع واسم العميل.",
      savedQuotesTab: "العروض المحفوظة",
      calculatorTab: "الحاسبة النشطة",
      savedQuotesTitle: "سجل عروض الأسعار المحفوظة",
      savedQuotesEmpty: "لا توجد عروض أسعار محفوظة حالياً.",
      loadQuoteBtn: "فتح في الحاسبة",
      openPrintViewBtn: "نسخة الطباعة",
      deleteQuoteBtn: "حذف",
      customModalTitle: "إضافة بند مخصص إلى عرض السعر",
      customLabel: "وصف العمل أو المادة",
      customCategory: "المرحلة / القسم",
      customUnit: "الوحدة",
      customQty: "الكمية",
      customPrice: "سعر الوحدة HT",
      addBtn: "إضافة إلى العرض",
      cancelBtn: "إلغاء",
      catalogPickerTitle: "الاستيراد من دليل الأسعار BPU",
      catalogPickerSearch: "ابحث عن إسمنت، حديد، خرسانة، رمل...",
      addedLineToast: "تمت إضافة البند إلى عرض السعر",
      printHeaderTitle: "جدول الكميات وعرض السعر التقديري (DEVIS BQE)",
      printIssuedOn: "تاريخ الإصدار",
      printValidity: "مدة الصلاحية",
      printValidityValue: "30 يوماً",
      printClientBlock: "صاحب المشروع / العميل",
      printProjectBlock: "تعريف المشروع",
      printSignatureClient: "موافقة وتوقيع العميل",
      printSignatureCompany: "تأشيرة مكتب الدراسات — CityMaker",
      printDisclaimer:
        "تم إعداد هذا التقدير بناءً على الأسعار المرجعية دون ضريبة لدليل CityMaker. يتم تأكيد المبلغ النهائي بعد حصر الكميات على مخططات التنفيذ للخرسانة المسلحة والدراسة الجيوتقنية.",
      rateNote: "أسعار صرف استرشادية: 1 يورو = 10.85 درهم • 1 دولار = 10.00 درهم",
      filterAllPhases: "كل المراحل",
      onlyActiveToggle: "البنود المحتسبة فقط",
      toggleUnitHint: "تبديل كغ ↔ طن",
    },
    catalog: {
      eyebrow: "جدول أسعار الوحدة (BPU)",
      title: "دليل مواد البناء والأسعار المرجعية",
      subtitle:
        "قاعدة بيانات قابلة للبحث والتصفية لمواد البناء والأعمال القياسية مع المواصفات التقنية والوحدات والأسعار القابلة للتحديث.",
      searchPlaceholder: "ابحث بالرمز أو المادة أو المعيار (مثل CPJ 45، FeE500، B25)...",
      allCategories: "جميع الفئات",
      addMaterialBtn: "إضافة مادة جديدة",
      colCode: "الرمز",
      colMaterial: "المادة / البند والمواصفات التقنية",
      colNorm: "المعيار / الفئة",
      colUnit: "الوحدة",
      colPriceHt: "السعر HT",
      colTrend: "السوق",
      colAction: "إجراء",
      trendUp: "ارتفاع",
      trendDown: "انخفاض",
      trendStable: "مستقر",
      addToDevis: "+ للعرض",
      addedToDevis: "تمت الإضافة",
      goToDevis: "عرض الحاسبة",
      editPrice: "تعديل السعر",
      savePrice: "حفظ",
      totalRefs: "مرجع في الدليل",
      priceUpdatedToast: "تم تحديث السعر بنجاح في قاعدة البيانات",
      materialCreatedToast: "تمت إضافة المادة الجديدة إلى الدليل",
      noResults: "لا توجد مواد تطابق بحثك.",
      modalTitle: "إضافة مرجع جديد إلى دليل الأسعار BPU",
      fieldCode: "الرمز (مثال MAT-11)",
      fieldCategory: "الفئة",
      fieldNameFr: "الاسم (بالفرنسية)",
      fieldNameAr: "الاسم (بالعربية)",
      fieldNameEn: "الاسم (بالإنجليزية)",
      fieldSpec: "المواصفات التقنية",
      fieldUnit: "الوحدة",
      fieldPriceMad: "السعر الافتراضي (درهم HT)",
      fieldNorm: "المعيار / الجرعة",
      fieldNote: "ملاحظة المورد / التغليف",
      disclaimer:
        "الأسعار المعروضة هي أسعار استرشادية دون احتساب الضريبة (HT) لسوق 2026 ويمكن تعديلها مباشرة لتعكس الأسعار المحلية.",
    },
    services: {
      eyebrow: "مكتب الدراسات والتنفيذ",
      title: "خدماتنا والدراسات التقنية",
      subtitle:
        "فريق متعدد التخصصات من مهندسي الهندسة المدنية والمعماريين والطبوغرافيين ومشرفي الأوراش لضمان جودة وأمان منشآتكم.",
      processTitle: "منهجية العمل الهندسي في CityMaker",
      processSubtitle: "مسار منظم من 4 مراحل يضمن الجودة والسلامة واحترام الميزانية والآجال.",
      deliverablesLabel: "المخرجات الرئيسية",
      normsLabel: "المرجع المعياري",
      requestServiceCta: "اطلب هذه الدراسة",
      estimateCta: "احسب التكلفة",
      items: [
        {
          key: "architecture",
          code: "SRV-01",
          title: "الهندسة المعمارية ومخططات التنفيذ",
          subtitle: "التصميم الفضائي، رخص البناء ونمذجة BIM",
          description:
            "إعداد كامل للمخططات المعمارية وملفات رخص البناء والنماذج الرقمية BIM لتحسين استغلال المساحات والإضاءة الطبيعية والعزل الحراري.",
          deliverables: [
            "تصورات ثلاثية الأبعاد وملفات APS / APD",
            "مخططات الترخيص والواجهات المقاسة",
            "دفاتر التفاصيل التقنية والتشطيبات",
            "نموذج رقمي BIM Revit / IFC",
          ],
          norms: "RGC / RTCM الحراري",
          turnaround: "2 إلى 4 أسابيع",
        },
        {
          key: "beton_arme",
          code: "SRV-02",
          title: "دراسة الخرسانة المسلحة والهياكل",
          subtitle: "الحساب الإنشائي والمقاوم للزلازل ومخططات التسليح",
          description:
            "نمذجة وحساب هياكل الخرسانة المسلحة ومسبقة الإجهاد والهياكل المعدنية مع ترشيد استهلاك الحديد والامتثال الكامل لمعايير مقاومة الزلازل.",
          deliverables: [
            "مذكرات الحساب السكوني والزلزالي",
            "مخططات الأساسات والقولبة والتسليح",
            "جداول حديد التسليح وحصر الكميات",
            "التنسيق مع مكاتب المراقبة التقنية",
          ],
          norms: "BAEL 91 / Eurocode 2 / RPS 2011",
          turnaround: "10 إلى 20 يوماً",
        },
        {
          key: "suivi_chantier",
          code: "SRV-03",
          title: "تتبع وتنسيق الأوراش (OPC)",
          subtitle: "إدارة التنفيذ، الجدولة الزمنية، الجودة والسلامة",
          description:
            "إشراف يومي على جميع فرق العمل، مراقبة جودة الخرسانة والحديد عبر المختبرات المعتمدة، تدبير الكشوفات المالية والاستلام المؤقت والنهائي.",
          deliverables: [
            "جدول زمني متكامل MS Project / Primavera",
            "تقارير أسبوعية ومحاضر الاستلام",
            "تتبع اختبارات المختبر (مقاومة الخرسانة)",
            "تدقيق الكشوفات والمستخلصات المالية",
          ],
          norms: "CCAG-T / ISO 9001 & HSE",
          turnaround: "طيلة مدة الورش",
        },
        {
          key: "topographie",
          code: "SRV-04",
          title: "الطبوغرافيا والتوطين المساحي",
          subtitle: "الرفع عبر GNSS والمحطة الشاملة وحساب المكعبات",
          description:
            "خدمات طبوغرافية عالية الدقة لتوطين المنشآت والمحاور، الرفع الارتفاعي، حساب كميات الحفر والردم وإعداد مخططات المطابقة بعد التنفيذ.",
          deliverables: [
            "مخطط طبوغرافي ومنحنيات التسوية DWG",
            "توطين المحاور والمناسيب المرجعية",
            "حساب معتمد لمكعبات الحفر والردم",
            "مخططات ما بعد التنفيذ للشبكات",
          ],
          norms: "IGT / الشبكة الجيوديسية",
          turnaround: "3 إلى 7 أيام",
        },
        {
          key: "genie_civil",
          code: "SRV-05",
          title: "الهندسة المدنية والمنشآت الفنية",
          subtitle: "الجسور، الجدران الاستنادية، الطرق والصرف الصحي",
          description:
            "تصميم وإنجاز مشاريع البنية التحتية الكبرى: الجسور، المنشآت المائية، أحواض تصريف الأمطار، شبكات الماء الصالح للشرب والطرق والمنصات الصناعية.",
          deliverables: [
            "التخطيط المساري والمقاطع الطولية والعرضية",
            "الدراسات الهيدروليكية وتصميم الطرق",
            "دراسة الجدران الاستنادية والأوتاد",
            "ملفات طلبات العروض وجداول BPU",
          ],
          norms: "CPC / GMTR / Fascicules",
          turnaround: "3 إلى 6 أسابيع",
        },
      ],
      steps: [
        {
          num: "01",
          title: "التشخيص وجمع المعطيات",
          desc: "دراسة الموقع والرفع الطبوغرافي والتقرير الجيوتقني ودفتر التحملات.",
        },
        {
          num: "02",
          title: "النمذجة والحسابات",
          desc: "الحساب الإنشائي وترشيد المواد وإعداد تقدير مالي مفصل.",
        },
        {
          num: "03",
          title: "مخططات التنفيذ",
          desc: "إصدار مخططات الخرسانة والطرق المصادق عليها وجاهزة للورش.",
        },
        {
          num: "04",
          title: "التنفيذ والاستلام",
          desc: "مواكبة صارمة للأشغال واختبارات الجودة حتى التسليم النهائي.",
        },
      ],
    },
    projects: {
      eyebrow: "معرض الأعمال والمراجع",
      title: "إنجازاتنا في الهندسة المدنية والبناء",
      subtitle:
        "استعرض نماذج من المشاريع المنجزة وفق التزاماتنا الصارمة بالجودة الإنشائية وشفافية التكلفة واحترام الآجال.",
      surfaceLabel: "المساحة",
      budgetLabel: "الميزانية HT",
      durationLabel: "المدة",
      monthsUnit: "شهر",
      yearLabel: "سنة التسليم",
      concreteLabel: "حجم الخرسانة",
      steelLabel: "حديد التسليح",
      scopeLabel: "نطاق الأشغال المنجزة",
      clientLabel: "صاحب المشروع",
      viewDetails: "البطاقة التقنية",
      closeModal: "إغلاق",
      estimateSimilar: "قدّر مشروعاً مشابهاً",
      noProjects: "لا توجد مشاريع في هذه الفئة.",
      totalSurfaceKpi: "إجمالي المساحات",
      totalConcreteKpi: "إجمالي الخرسانة",
      avgDurationKpi: "متوسط المدة",
    },
    contact: {
      eyebrow: "التواصل وطلب دراسة",
      title: "أخبرنا عن مشروعك الإنشائي",
      subtitle:
        "ارفع مخططاتك (PDF أو DWG أو DXF أو صور) واحصل على دراسة تقنية مخصصة وعرض سعر مفصل من طرف مهندسينا.",
      formTitle: "استمارة طلب الدراسة وإيداع المخططات",
      fullName: "الاسم الكامل *",
      company: "الشركة / المؤسسة",
      email: "البريد الإلكتروني *",
      phone: "رقم الهاتف *",
      serviceType: "نوع الخدمة المطلوبة *",
      location: "موقع المشروع / المدينة",
      surface: "المساحة التقديرية (م²)",
      budget: "الميزانية الاسترشادية (درهم)",
      linkedQuote: "مرجع عرض السعر (اختياري)",
      message: "الوصف التقني للمشروع *",
      messagePlaceholder:
        "اذكر طبيعة المشروع (فيلا، عمارة، مستودع، طرق VRD)، مرحلة المشروع الحالية، المدينة والمدة الزمنية المطلوبة...",
      uploadTitle: "إرفاق المخططات أو دفتر التحملات (اختياري)",
      uploadHint: "اسحب الملف وأفلته هنا أو",
      uploadBrowse: "اختر ملفاً",
      uploadAccepted: "الصيغ المقبولة: PDF, DWG, DXF, PNG, JPG — الحد الأقصى 15 ميغابايت",
      uploadRemove: "إزالة",
      uploadTooLarge: "حجم الملف يتجاوز الحد الأقصى المسموح به (15 ميغابايت).",
      uploadInvalidType: "صيغة غير مدعومة. يرجى رفع PDF أو DWG أو DXF أو PNG أو JPG.",
      submitBtn: "إرسال طلب الدراسة",
      submittingBtn: "جاري الإرسال...",
      successTitle: "تم تسجيل طلب الدراسة بنجاح",
      successBody:
        "شكراً لتواصلك. تم حفظ ملفك التقني والمخطط المرفق بنجاح. سيتواصل معك أحد مهندسي CityMaker خلال 24 إلى 48 ساعة عمل.",
      successRef: "مرجع الطلب",
      sendAnother: "إرسال طلب جديد",
      downloadPlan: "تحميل المخطط المرفق",
      recentTitle: "أحدث الطلبات المسجلة",
      recentEmpty: "لم يتم تقديم أي طلبات بعد.",
      officeTitle: "المقر الرئيسي ومكتب الدراسات",
      officeAddress: "148 شارع أنفا، حي راسين، 20100 الدار البيضاء، المغرب",
      officeHours: "الإثنين – الجمعة: 08:30 – 18:00 • السبت: 09:00 – 13:00",
      officePhone: "+212 5 22 48 90 15",
      officeEmail: "ingenierie@citymaker-btp.ma",
      serviceOptions: {
        devis_global: "عرض سعر شامل ومقاولة عامة (TCE)",
        architecture: "الهندسة المعمارية ومخططات التنفيذ",
        beton_arme: "دراسة الخرسانة المسلحة والهياكل",
        suivi_chantier: "تتبع وتنسيق الأوراش (OPC)",
        topographie: "الطبوغرافيا والتوطين المساحي",
        genie_civil: "الهندسة المدنية والطرق والمنشآت الفنية",
      },
      statusLabels: {
        new: "مستلم",
        in_review: "قيد الدراسة",
        quoted: "تم التسعير",
      },
    },
    footer: {
      description:
        "منصة متكاملة للهندسة المدنية وتقدير تكاليف البناء وتنفيذ المشاريع الإنشائية بدقة تقنية وشفافية كاملة في الأسعار.",
      navTitle: "التصفح",
      servicesTitle: "الخبرات الهندسية",
      contactTitle: "معلومات الاتصال",
      certifications: "معتمد في الهندسة المدنية • مطابق لمعايير RPS 2011 • ISO 9001",
      rights: "جميع الحقوق محفوظة.",
    },
    quoteView: {
      backToEstimator: "العودة إلى الحاسبة",
      printPdf: "طباعة / حفظ PDF",
      requestStudy: "إرفاق مع طلب دراسة",
      notFound: "عرض السعر غير موجود.",
      reference: "المرجع",
      statusDraft: "عرض سعر تقديري BQE",
    },
  },

  en: {
    brand: {
      name: "CityMaker",
      tagline: "Civil Engineering & Construction",
      subline: "Engineering Studio • General Contracting • BPU Costing",
    },
    nav: {
      home: "Home",
      estimator: "Cost Estimator",
      catalog: "Materials BPU",
      services: "Services",
      projects: "Projects",
      contact: "Contact",
      ctaQuote: "Estimate Cost",
      savedQuotes: "Saved Quotes",
      menu: "Menu",
      close: "Close",
    },
    categories: {
      terrassement: {
        title: "Earthworks & Foundations",
        short: "Foundations",
        desc: "Excavation/backfill, lean concrete, RC footings and sub-base preparation.",
      },
      gros_oeuvre: {
        title: "Structural Works (Gros Œuvre)",
        short: "Structural",
        desc: "RC columns/beams/slabs, HA rebar steel, masonry walls and waterproofing.",
      },
      second_oeuvre: {
        title: "Finishing & MEP (Second Œuvre)",
        short: "Finishing",
        desc: "Plastering, porcelain tiling, painting, plumbing, electrical and glazing.",
      },
      vrd: {
        title: "VRD (Roads & Utilities)",
        short: "VRD",
        desc: "Roadbed grading, storm/sewer drainage, hot-mix asphalt, curbs and manholes.",
      },
      materials: {
        title: "Standard BTP Materials",
        short: "Materials",
        desc: "Portland cement, rebar steel, gravel, washed sand, bricks and ready-mix.",
      },
    },
    projectCategories: {
      all: "All Projects",
      residential: "Residential",
      commercial: "Commercial",
      infrastructure: "Infrastructure & Roads",
      industrial: "Industrial",
    },
    home: {
      badge: "Certified Civil Engineering • NM / Eurocode / RPS 2011",
      heroTitle: "Build with precision,",
      heroTitleHighlight: "estimate construction costs instantly.",
      heroSubtitle:
        "CityMaker empowers contractors, civil engineers, architects, and developers with structural engineering, turnkey BTP execution, and real-time itemized Bill of Quantities (BOQ) estimation.",
      ctaPrimary: "Estimate Cost",
      ctaSecondary: "Request Engineering Study",
      ctaCatalog: "Browse BPU Catalog",
      trustItems: [
        "Instant Excl. Tax / 20% VAT / Incl. Tax",
        "Live MAD / EUR / USD conversion",
        "Clean printable & PDF quote sheet",
        "Upload PDF / DWG technical plans",
      ],
      kpiProjects: "Projects Completed",
      kpiConcrete: "Tons of Concrete Poured",
      kpiSatisfaction: "Client Satisfaction",
      kpiEngineers: "Engineers & Specialists",
      servicesEyebrow: "Core Disciplines",
      servicesTitle: "End-to-end civil engineering execution",
      servicesSubtitle:
        "From geotechnical & reinforced concrete studies through turnkey structural delivery and VRD networks.",
      servicesViewAll: "Explore all services",
      simulatorBannerEyebrow: "Engineering Tool — BTP Estimator",
      simulatorBannerTitle: "Calculate your itemized quote live with zero reloads",
      simulatorBannerText:
        "Select construction phases, adjust quantities in m², m³, linear meters or tons, edit unit prices to match local suppliers, and export a clean, database-backed estimate.",
      simulatorBannerPoints: [
        "Pre-loaded Earthworks, Structural, Finishing & VRD phases",
        "100% editable unit prices plus custom line items",
        "Live cost per m² ratio and visual phase distribution",
        "Save to PostgreSQL, export CSV, or print official quote PDF",
      ],
      simulatorBannerCta: "Launch Cost Estimator",
      projectsEyebrow: "Featured Portfolio",
      projectsTitle: "Infrastructure & buildings delivered at scale",
      projectsSubtitle:
        "Residential developments, corporate towers, logistics platforms, prestressed viaducts and urban roads.",
      projectsViewAll: "View full portfolio",
      catalogPreviewEyebrow: "2026 BPU Price Index",
      catalogPreviewTitle: "Reference construction material prices",
      catalogPreviewSubtitle:
        "Current BTP market unit prices (excl. VAT) — add any material directly into your live estimate.",
      catalogPreviewCta: "Open full BPU catalog",
      ctaBandTitle: "Have architectural or CAD plans (PDF / DWG)?",
      ctaBandText:
        "Upload your drawings to our structural engineering office for an accurate quantity takeoff, RC study, and detailed proposal within 48 hours.",
      ctaBandBtn1: "Upload My Plans",
      ctaBandBtn2: "Estimate Budget",
    },
    estimator: {
      eyebrow: "Price Simulator / Devis BTP",
      title: "Interactive Construction Cost Estimator",
      subtitle:
        "Edit quantities and unit prices (excl. tax) instantaneously. Switch between MAD, EUR, and USD, then save or export a crisp itemized quote.",
      presetsLabel: "Quick presets:",
      presetVilla: "Villa R+1 (320 m²)",
      presetBuilding: "Building R+4 (1,400 m²)",
      presetVrd: "VRD Roads (2,500 m²)",
      presetZero: "Clear all to 0",
      projectInfoTitle: "Project & Client Details",
      projectTitleLabel: "Project title",
      projectTitlePlaceholder: "e.g. Modern R+1 Villa — Plot 14",
      clientNameLabel: "Client / Owner",
      clientNamePlaceholder: "Full name or company",
      clientEmailLabel: "Email",
      clientPhoneLabel: "Phone",
      locationLabel: "City / Site location",
      locationPlaceholder: "Casablanca, Rabat, Tangier...",
      surfaceLabel: "Built area (m²)",
      notesLabel: "Technical notes / Assumptions",
      notesPlaceholder: "Site access constraints, soil class, target timeline...",
      currencyLabel: "Currency",
      tvaLabel: "VAT (%)",
      addCustomLine: "Custom line",
      addFromCatalog: "Add from BPU",
      resetDefaults: "Default prices",
      colCode: "Code",
      colDesignation: "Work Item Description",
      colUnit: "Unit",
      colQty: "Quantity",
      colUnitPrice: "Unit Price",
      colSubtotal: "Total Excl. VAT",
      editedBadge: "Edited",
      resetPriceTitle: "Restore default BPU unit price",
      removeLineTitle: "Remove line item",
      activeItemsCount: "active items",
      phaseSubtotal: "Phase subtotal (HT)",
      summaryTitle: "Quote Summary",
      summaryRef: "Working estimate",
      summaryDistribution: "Cost breakdown by phase",
      summaryTotalHt: "Subtotal Excl. VAT (HT)",
      summaryTva: "VAT (TVA)",
      summaryTotalTtc: "Grand Total Incl. VAT (TTC)",
      summaryCostPerM2: "Estimated cost / m² (TTC)",
      summaryNoSurface: "Enter surface area for /m² ratio",
      saveQuoteBtn: "Save Quote",
      savingBtn: "Saving...",
      printQuoteBtn: "Export / Print PDF",
      exportCsvBtn: "Export CSV",
      requestStudyBtn: "Request Official Study",
      savedToast: "Quote saved successfully under reference",
      saveErrorToast: "Could not save quote. Please check required fields.",
      validationNoItems: "Enter at least one item with quantity greater than 0.",
      validationMissingFields: "Please enter both the project title and client name.",
      savedQuotesTab: "Saved Quotes",
      calculatorTab: "Live Estimator",
      savedQuotesTitle: "Saved Quotes History (PostgreSQL)",
      savedQuotesEmpty: "No saved quotes yet.",
      loadQuoteBtn: "Load into Estimator",
      openPrintViewBtn: "Quote Sheet",
      deleteQuoteBtn: "Delete",
      customModalTitle: "Add Custom Line Item",
      customLabel: "Item or material description",
      customCategory: "Phase / Trade",
      customUnit: "Unit",
      customQty: "Quantity",
      customPrice: "Unit price (excl. VAT)",
      addBtn: "Add to Quote",
      cancelBtn: "Cancel",
      catalogPickerTitle: "Import from BPU Materials Catalog",
      catalogPickerSearch: "Search cement, rebar, ready-mix, gravel...",
      addedLineToast: "Item added to live estimate",
      printHeaderTitle: "ITEMIZED COST ESTIMATE / BILL OF QUANTITIES",
      printIssuedOn: "Issued on",
      printValidity: "Validity",
      printValidityValue: "30 days",
      printClientBlock: "Client / Owner",
      printProjectBlock: "Project Identification",
      printSignatureClient: "Approved by — Client",
      printSignatureCompany: "Engineering Stamp — CityMaker",
      printDisclaimer:
        "This estimate is computed using indicative unit prices (excl. VAT) from the CityMaker BPU database. Final contractual pricing is confirmed after detailed structural quantity takeoff and geotechnical survey.",
      rateNote: "Indicative FX rates: 1 EUR = 10.85 MAD • 1 USD = 10.00 MAD",
      filterAllPhases: "All phases",
      onlyActiveToggle: "Non-zero items only",
      toggleUnitHint: "Toggle kg ↔ ton",
    },
    catalog: {
      eyebrow: "Unit Price Schedule (BPU)",
      title: "Materials & BTP Price Catalog",
      subtitle:
        "Searchable, filterable market price database for standard construction materials and work items with technical specs, norms, and editable reference prices.",
      searchPlaceholder: "Search by code, material, or norm (e.g. CPJ 45, FeE500, B25)...",
      allCategories: "All categories",
      addMaterialBtn: "New BPU Item",
      colCode: "Code",
      colMaterial: "Material / Item & Technical Specs",
      colNorm: "Standard / Grade",
      colUnit: "Unit",
      colPriceHt: "Price Excl. VAT",
      colTrend: "Market",
      colAction: "Actions",
      trendUp: "Rising",
      trendDown: "Easing",
      trendStable: "Stable",
      addToDevis: "+ Quote",
      addedToDevis: "Added",
      goToDevis: "Open Estimator",
      editPrice: "Edit price",
      savePrice: "Save",
      totalRefs: "BPU entries",
      priceUpdatedToast: "BPU unit price updated in database",
      materialCreatedToast: "New item added to BPU catalog",
      noResults: "No materials match your current filters.",
      modalTitle: "Add Reference to BPU Catalog",
      fieldCode: "BPU Code (e.g. MAT-11)",
      fieldCategory: "Category",
      fieldNameFr: "Name (French)",
      fieldNameAr: "Name (Arabic)",
      fieldNameEn: "Name (English)",
      fieldSpec: "Technical specifications",
      fieldUnit: "Unit",
      fieldPriceMad: "Default Unit Price (MAD excl. VAT)",
      fieldNorm: "Norm / Mix Grade",
      fieldNote: "Packaging / Supplier note",
      disclaimer:
        "Displayed rates are indicative 2026 market unit prices (Excl. VAT) and can be updated inline to reflect regional supplier quotes.",
    },
    services: {
      eyebrow: "Engineering & Delivery",
      title: "Services & Technical Studies",
      subtitle:
        "A multidisciplinary team of structural engineers, architects, licensed surveyors, and site managers committed to durable, code-compliant infrastructure.",
      processTitle: "The CityMaker Engineering Workflow",
      processSubtitle: "A disciplined 4-stage framework controlling safety, schedule, and construction cost.",
      deliverablesLabel: "Key Deliverables",
      normsLabel: "Standards",
      requestServiceCta: "Request This Study",
      estimateCta: "Estimate Cost",
      items: [
        {
          key: "architecture",
          code: "SRV-01",
          title: "Architecture & Execution Plans",
          subtitle: "Spatial design, building permits & BIM coordination",
          description:
            "Complete architectural design packages from schematic concept to building permit drawings and coordinated BIM models optimizing floor efficiency and thermal comfort.",
          deliverables: [
            "3D visualizations & schematic/DD dossiers",
            "Permit drawings & dimensioned elevations",
            "Construction detailing & finish schedules",
            "Coordinated Revit / IFC BIM model",
          ],
          norms: "RGC / Thermal Code RTCM",
          turnaround: "2 to 4 weeks",
        },
        {
          key: "beton_arme",
          code: "SRV-02",
          title: "Reinforced Concrete & Structural Study",
          subtitle: "Static/seismic finite-element modeling & rebar detailing",
          description:
            "Finite-element analysis and structural engineering for reinforced concrete, prestressed slabs, and steel frames optimizing rebar ratios and seismic resilience.",
          deliverables: [
            "Static & seismic calculation notes",
            "Foundation, formwork & rebar bar-bending plans",
            "Steel schedules & preliminary BOQ takeoffs",
            "Independent technical control approval support",
          ],
          norms: "BAEL 91 / Eurocode 2 / RPS 2011",
          turnaround: "10 to 20 days",
        },
        {
          key: "suivi_chantier",
          code: "SRV-03",
          title: "Site Supervision & Management (OPC)",
          subtitle: "Construction control, scheduling, QA/QC & HSE safety",
          description:
            "Day-to-day multi-trade coordination, concrete and steel lab testing verification, progress payment auditing, and provisional/final commissioning.",
          deliverables: [
            "Master schedule (MS Project / Primavera)",
            "Weekly site reports & inspection certificates",
            "Lab QA/QC cylinder crush & compaction tracking",
            "Payment certificate & variation order checks",
          ],
          norms: "CCAG-T / ISO 9001 & HSE",
          turnaround: "Project duration",
        },
        {
          key: "topographie",
          code: "SRV-04",
          title: "Topography & Land Surveying",
          subtitle: "GNSS surveys, total station setting-out & earthworks volumes",
          description:
            "High-precision surveying for structural setting-out, elevation contouring, certified cut-and-fill volume computation, and structural monitoring.",
          deliverables: [
            "Contour survey & spot levels (DWG)",
            "Gridline setting-out & datum benchmarks",
            "Certified cut/fill earthworks cubatures",
            "As-built utility & structure drawings",
          ],
          norms: "IGT / Geodetic Datum",
          turnaround: "3 to 7 days",
        },
        {
          key: "genie_civil",
          code: "SRV-05",
          title: "Civil Engineering, VRD & Bridges",
          subtitle: "Viaducts, retaining walls, roadways & urban drainage",
          description:
            "Design and execution of heavy civil infrastructure: highway bridges, box culverts, retention basins, potable water/sewer networks, roads and industrial yards.",
          deliverables: [
            "Horizontal alignment, long & cross sections",
            "Hydraulic sizing & pavement thickness design",
            "Retaining wall & deep pile foundation studies",
            "Tender documents (DCE) & unit price schedules",
          ],
          norms: "CPC / Eurocode / GMTR",
          turnaround: "3 to 6 weeks",
        },
      ],
      steps: [
        {
          num: "01",
          title: "Site Diagnosis & Inputs",
          desc: "Topographic survey, geotechnical soil report, and functional program review.",
        },
        {
          num: "02",
          title: "Modeling & Optimization",
          desc: "Structural calculations, material ratio tuning, and itemized BPU budgeting.",
        },
        {
          num: "03",
          title: "Execution Drawings",
          desc: "Approved RC, MEP, and VRD working drawings issued ready for construction.",
        },
        {
          num: "04",
          title: "Delivery & Handover",
          desc: "Disciplined site supervision, laboratory testing, and compliant handover.",
        },
      ],
    },
    projects: {
      eyebrow: "Portfolio & Track Record",
      title: "Completed Civil Engineering Projects",
      subtitle:
        "Filter our delivered residential, commercial, industrial, and road infrastructure projects with verified areas, budgets, and timelines.",
      surfaceLabel: "Surface",
      budgetLabel: "Budget (Excl. VAT)",
      durationLabel: "Timeline",
      monthsUnit: "months",
      yearLabel: "Completed",
      concreteLabel: "Concrete",
      steelLabel: "Rebar Steel",
      scopeLabel: "Engineering Scope",
      clientLabel: "Client",
      viewDetails: "Technical Sheet",
      closeModal: "Close",
      estimateSimilar: "Estimate similar project",
      noProjects: "No projects in this category.",
      totalSurfaceKpi: "Cumulative Area",
      totalConcreteKpi: "Concrete Poured",
      avgDurationKpi: "Average Timeline",
    },
    contact: {
      eyebrow: "Contact & Engineering Study",
      title: "Start your construction project",
      subtitle:
        "Upload your architectural or CAD plans (PDF, DWG, DXF, or images) to receive a custom engineering study and formal quote from our team.",
      formTitle: "Custom Study Request & Plan Upload",
      fullName: "Full name *",
      company: "Company / Organization",
      email: "Email address *",
      phone: "Phone number *",
      serviceType: "Service type *",
      location: "Project city / site",
      surface: "Estimated area (m²)",
      budget: "Indicative budget (MAD)",
      linkedQuote: "Estimator quote ref. (optional)",
      message: "Project technical description *",
      messagePlaceholder:
        "Describe your project type (villa, R+n building, warehouse, VRD), current status (raw plot, architectural drawings ready), location, and target schedule...",
      uploadTitle: "Attach plans or technical specs (optional)",
      uploadHint: "Drag and drop your file here, or",
      uploadBrowse: "browse files",
      uploadAccepted: "Accepted formats: PDF, DWG, DXF, PNG, JPG — Max 15 MB",
      uploadRemove: "Remove",
      uploadTooLarge: "File exceeds the maximum allowed size of 15 MB.",
      uploadInvalidType: "Unsupported format. Please upload PDF, DWG, DXF, PNG, or JPG.",
      submitBtn: "Submit Study Request",
      submittingBtn: "Submitting...",
      successTitle: "Engineering study request received",
      successBody:
        "Thank you. Your project dossier and attachment have been securely recorded. A CityMaker engineer will respond within 24–48 business hours.",
      successRef: "Request Reference",
      sendAnother: "Submit another request",
      downloadPlan: "Download attached plan",
      recentTitle: "Recent Submitted Requests",
      recentEmpty: "No requests submitted yet.",
      officeTitle: "Headquarters & Engineering Desk",
      officeAddress: "148 Boulevard d'Anfa, Racine District, 20100 Casablanca, Morocco",
      officeHours: "Mon – Fri: 08:30 – 18:00 • Sat: 09:00 – 13:00",
      officePhone: "+212 5 22 48 90 15",
      officeEmail: "ingenierie@citymaker-btp.ma",
      serviceOptions: {
        devis_global: "Turnkey Quote & General Contracting",
        architecture: "Architecture & Execution Plans",
        beton_arme: "Reinforced Concrete & Structural Study",
        suivi_chantier: "Site Supervision & Management (OPC)",
        topographie: "Topography & Land Surveying",
        genie_civil: "Civil Engineering, VRD & Bridges",
      },
      statusLabels: {
        new: "Received",
        in_review: "In Review",
        quoted: "Quoted",
      },
    },
    footer: {
      description:
        "Modern civil engineering, BTP price estimation, and turnkey construction platform built for technical precision and cost transparency.",
      navTitle: "Navigation",
      servicesTitle: "Core Expertise",
      contactTitle: "Contact",
      certifications: "Licensed Civil Contractor • RPS 2011 Compliant • ISO 9001",
      rights: "All rights reserved.",
    },
    quoteView: {
      backToEstimator: "Back to Estimator",
      printPdf: "Print / Save as PDF",
      requestStudy: "Attach to Study Request",
      notFound: "Quote not found.",
      reference: "Reference",
      statusDraft: "Itemized Estimate BOQ",
    },
  },
};

export function pickLangText(
  lang: LangCode,
  fr: string,
  ar: string,
  en: string
): string {
  if (lang === "ar") return ar || fr;
  if (lang === "en") return en || fr;
  return fr;
}
