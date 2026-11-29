/* ==========================================================================
   PORTFOLIO — CONFIGURATION
   --------------------------------------------------------------------------
   Toutes les informations modifiables du site sont dans ce fichier :
     • SITE       → identité, entreprise, contact, CV
     • DOCUMENTS  → documents téléchargeables, page par page

   Ajouter un document téléchargeable :
     1. Dépose le fichier dans le dossier documents/<page>/
        (ex : documents/e5/tableau-de-synthese.pdf)
     2. Indique son chemin dans le champ « fichier » de l'élément voulu.
   Un élément sans « fichier » ni « lien » s'affiche avec la mention « À venir ».
   ========================================================================== */

window.SITE = {
  nom: "Swann Couppé",
  initiales: "SC",
  formation: "BTS SIO option SISR",
  promo: "2025 – 2027",
  enRedaction: false, // badge « Site en cours de rédaction »

  entreprise: {
    role: "Alternance",
    nom: "Agiléva",
    url: "",
  },

  contact: {
    email: "",
    linkedin: "",
    github: "",
  },

  cv: {
    fr: "", // ex : "documents/cv/CV-Swann-Couppe-FR.pdf"
    en: "", // ex : "documents/cv/CV-Swann-Couppe-EN.pdf"
  },
};

/* --------------------------------------------------------------------------
   DOCUMENTS
   Chaque page contient des groupes, chaque groupe une liste d'éléments :
     {
       titre:       "Titre affiché",
       description: "Courte description",
       tags:        ["B1.1", "Windows Server"],
       date:        "Janvier 2026",
       pages:       12,
       fichier:     "documents/e5/mon-document.pdf",  // fichier téléchargeable
       lien:        "https://…",                      // lien externe (facultatif)
       une:         true,                             // mis en avant sur l'accueil
     }
   Un même élément peut apparaître sur plusieurs pages (ex : PROJET_SFLIX).
   -------------------------------------------------------------------------- */
const PROJET_SFLIX = {
  titre: "S-FLIX — NAS multimédia auto-hébergé",
  description: "Reconversion d'une tour PC en NAS multimédia : stockage mutualisé MergerFS + parité SnapRAID, médiathèque Jellyfin sous Docker et accès distant chiffré par VPN WireGuard.",
  tags: ["Debian / OpenMediaVault", "MergerFS + SnapRAID", "Docker / Jellyfin", "WireGuard"],
  date: "2025 – 2026",
  pages: 39,
  fichier: "documents/e6/E6-Projet-NAS-S-FLIX-Swann-Couppe.pdf",
  une: true,
};

const PROJET_SMB = {
  titre: "WireGuard VPN + partage SMB",
  description: "Liaison directe et sécurisée entre deux PC Windows 11 via Internet : tunnel WireGuard chiffré, partage SMB, règles de pare-feu et redirection de port sur la box.",
  tags: ["WireGuard", "SMB", "Windows 11", "Pare-feu"],
  date: "2025 – 2026",
  pages: 23,
  fichier: "documents/e6/E6-Projet-partage-SMB-Swann-Couppe.pdf",
  une: true,
};

const PROJET_LAB = {
  titre: "S-FLIX Lab — maquette virtualisée du NAS",
  description: "Reconstruction du NAS sur la baie du BTS : 3 VM Proxmox, RAID 5, partages SMB3, Jellyfin, supervision Zabbix et accès par Tailscale, avec une panne démontrée en direct.",
  tags: ["Proxmox", "OpenMediaVault", "RAID 5", "Zabbix", "Tailscale"],
  date: "Oct. – nov. 2026",
  pages: 22,
  fichier: "documents/e6/E6-S-FLIX-Lab-Dossier-Swann-Couppe.pdf",
  une: true,
};

const DOSSIER_E5 = {
  titre: "Migration de 240 postes d'Acronis vers Microsoft Defender",
  description: "Dossier complet de la réalisation menée chez Agiléva : contexte, déroulement par jalons, choix techniques, sauvegarde Cegestion, résultats et bilan.",
  tags: ["Microsoft Defender", "Intune", "Entra ID", "PowerShell"],
  date: "Sept. – oct. 2026",
  pages: 20,
  fichier: "documents/e5/E5-Dossier-Migration-Acronis-Defender-Swann-Couppe.pdf",
  une: true,
};

window.DOCUMENTS = {
  projets: [
    {
      groupe: "Projets en entreprise — Agiléva",
      items: [DOSSIER_E5],
    },
    {
      groupe: "Projets systèmes & réseaux",
      items: [PROJET_LAB, PROJET_SFLIX, PROJET_SMB],
    },
  ],

  competences: [
    {
      groupe: "Certifications & attestations",
      items: [
        { titre: "Certification", description: "Certificat ou attestation de formation à venir.", fichier: "" },
      ],
    },
  ],

  veille: [
    {
      groupe: "Synthèses de veille",
      items: [
        { titre: "Synthèse de veille technologique", description: "Document de synthèse de ma veille.", fichier: "" },
      ],
    },
  ],

  e5: [
    {
      groupe: "Projet — Migration d'Acronis vers Microsoft Defender",
      items: [
        DOSSIER_E5,
        {
          titre: "Note de cadrage",
          description: "Pourquoi ce projet, son périmètre, ses objectifs, son planning et son organisation, validés au Go projet.",
          date: "Oct. 2026",
          pages: 6,
          fichier: "documents/e5/E5-Note-de-cadrage-Migration-Defender.pdf",
        },
        {
          titre: "Comparaison des solutions",
          description: "Étude préalable : garder Acronis, passer à Microsoft Defender ou changer d'éditeur, comparés sur quatre axes.",
          date: "Oct. 2026",
          pages: 5,
          fichier: "documents/e5/E5-Comparaison-des-solutions.pdf",
        },
        {
          titre: "Cahier des charges",
          description: "Les exigences de la migration, qui ont servi de critères de recette.",
          date: "Oct. 2026",
          pages: 5,
          fichier: "documents/e5/E5-Cahier-des-charges-Migration-Defender.pdf",
        },
        {
          titre: "Procédure de migration",
          description: "Annexe : les neuf étapes de la migration, avec un contrôle à valider avant de passer à la suivante.",
          date: "Oct. 2026",
          pages: 3,
          fichier: "documents/e5/E5-Procedure-de-migration-Defender.pdf",
        },
        {
          titre: "Documentation d'exploitation",
          description: "Après la migration : contrôles, gestes courants et dépannage de Defender, d'Intune et de la sauvegarde Cegestion.",
          date: "Oct. 2026",
          pages: 6,
          fichier: "documents/e5/E5-Documentation-exploitation-Defender.pdf",
        },
        {
          titre: "Retrait de l'agent Acronis",
          description: "Après la migration : retirer l'agent des 240 postes par un paquet Intune en deux passes, lot par lot, pour vider la console et clore le contrat.",
          date: "Oct. 2026",
          pages: 4,
          fichier: "documents/e5/E5-Procedure-retrait-Acronis.pdf",
        },
      ],
    },
    {
      groupe: "Documents officiels",
      items: [
        {
          titre: "Tableau de synthèse",
          description: "Récapitulatif des réalisations professionnelles et des compétences du bloc 1 mobilisées.",
          tags: ["Bloc 1"],
          fichier: "",
        },
      ],
    },
  ],

  e6: [
    {
      groupe: "S-FLIX Lab",
      items: [
        PROJET_LAB,
        { titre: "Schéma d'architecture", description: "La maquette S-FLIX Lab sur une page.", pages: 1, fichier: "documents/e6/E6-S-FLIX-Lab-Schema-Architecture.pdf" },
        { titre: "Adresses", description: "Fiche d'accès : services, connexions SSH et plan réseau du VLAN 17.", pages: 1, fichier: "documents/e6/E6-S-FLIX-Lab-Adresses.pdf" },
      ],
    },
    {
      groupe: "Autres réalisations",
      items: [PROJET_SFLIX, PROJET_SMB],
    },
  ],

  // Cartes affichées en bas de la page E6 (le reste est intégré à la page)
  e6_autres: [
    {
      items: [PROJET_SFLIX, PROJET_SMB],
    },
  ],

  exposes: [
    {
      groupe: "Exposés",
      items: [
        { titre: "Acronis Cyber Protect Cloud", description: "Sauvegarde et cybersécurité administrées depuis une console cloud.", lien: "exposes.html#expo-acronis" },
        { titre: "Microsoft Intune", description: "Administrer et sécuriser un parc hybride depuis le cloud.", lien: "exposes.html#expo-intune" },
        { titre: "La baie de brassage", description: "Le matériel qui fait vivre le réseau d'une entreprise.", lien: "exposes.html#expo-baie" },
      ],
    },
  ],
};
