 export const initialState={
    "departements": [
        {
            "id": 1,
            "nom": "Informatique",
            "responsable": {
                "id": 101,
                "nom": "Alaoui",
                "prenom": "Karim",
                "poste": "Chef de projet",
                "dateEmbauche": "2025-11-20",
                "actif": true,
                "contrat": {
                    "type": "CDI",
                    "dateDebut": "2025-11-20",
                    "dateFin": null,
                    "salaire": 12000
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 1,
                    "matricule": "EMP001",
                    "nom": "El Amrani",
                    "prenom": "Youssef",
                    "poste": "Développeur",
                    "dateEmbauche": "2024-03-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2024-03-15",
                        "dateFin": null,
                        "salaire": 8500
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-01",
                            "dateFin": "2024-07-10",
                            "justifiee": true
                        },
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-02-12",
                            "dateFin": "2024-02-14",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 2,
                    "matricule": "EMP002",
                    "nom": "Ouahbi",
                    "prenom": "Sara",
                    "poste": "Analyste",
                    "dateEmbauche": "2022-05-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2022-05-10",
                        "dateFin": null,
                        "salaire": 7200
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-08-05",
                            "dateFin": "2024-08-12",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 3,
                    "matricule": "EMP003",
                    "nom": "Benali",
                    "prenom": "Imane",
                    "poste": "Développeur",
                    "dateEmbauche": "2021-09-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-09-01",
                        "dateFin": null,
                        "salaire": 8000
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-04-01",
                            "dateFin": "2024-04-03",
                            "justifiee": true
                        }
                    ]
                }
            ]
        },
        {
            "id": 2,
            "nom": "Ressources Humaines",
            "responsable": {
                "id": 201,
                "nom": "Bennani",
                "prenom": "Salma",
                "poste": "Gestionnaire RH",
                "dateEmbauche": "2022-06-01",
                "actif": true,
                "contrat": {
                    "type": "CDD",
                    "dateDebut": "2023-01-01",
                    "dateFin": "2024-12-31",
                    "salaire": 6500
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 4,
                    "matricule": "EMP004",
                    "nom": "Bennis",
                    "prenom": "Omar",
                    "poste": "Assistante RH",
                    "dateEmbauche": "2020-06-12",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-06-12",
                        "dateFin": null,
                        "salaire": 9000
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-15",
                            "dateFin": "2024-07-20",
                            "justifiee": true
                        },
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-03-10",
                            "dateFin": "2024-03-12",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 5,
                    "matricule": "EMP005",
                    "nom": "Idrissi",
                    "prenom": "Nadia",
                    "poste": "Assistante RH",
                    "dateEmbauche": "2024-02-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2024-02-15",
                        "dateFin": null,
                        "salaire": 4800
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-20",
                            "dateFin": "2024-07-25",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 6,
                    "matricule": "EMP006",
                    "nom": "Zahraoui",
                    "prenom": "Rachid",
                    "poste": "Gestionnaire RH",
                    "dateEmbauche": "2020-03-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDD",
                        "dateDebut": "2020-03-10",
                        "dateFin": "2025-03-09",
                        "salaire": 6700
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-05-15",
                            "dateFin": "2024-05-17",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 7,
                    "matricule": "EMP007",
                    "nom": "El Idrissi",
                    "prenom": "Salim",
                    "poste": "Assistant RH",
                    "dateEmbauche": "2025-07-01",
                    "actif": true,
                    "contrat": {
                        "type": "Stage",
                        "dateDebut": "2025-07-01",
                        "dateFin": null,
                        "salaire": 5000
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-06-10",
                            "dateFin": "2024-06-15",
                            "justifiee": true
                        },
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-08-01",
                            "dateFin": "2024-08-02",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 8,
                    "matricule": "EMP008",
                    "nom": "Barakat",
                    "prenom": "Amal",
                    "poste": "Gestionnaire RH",
                    "dateEmbauche": "2021-09-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-09-15",
                        "dateFin": null,
                        "salaire": 6200
                    },
                    "absences": [
                        {
                            "type": "Congé maternité",
                            "dateDebut": "2024-03-01",
                            "dateFin": "2024-06-01",
                            "justifiee": true
                        }
                    ]
                }
            ]
        },
        {
            "id": 3,
            "nom": "Finance",
            "responsable": {
                "id": 301,
                "nom": "Chakiri",
                "prenom": "Omar",
                "poste": "Directeur financier",
                "dateEmbauche": "2018-01-10",
                "actif": true,
                "contrat": {
                    "type": "CDI",
                    "dateDebut": "2018-01-10",
                    "dateFin": null,
                    "salaire": 15000
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 9,
                    "matricule": "EMP009",
                    "nom": "El Khatib",
                    "prenom": "Rania",
                    "poste": "Comptable",
                    "dateEmbauche": "2022-03-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2022-03-01",
                        "dateFin": null,
                        "salaire": 6000
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-10-12",
                            "dateFin": "2024-10-14",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 10,
                    "matricule": "EMP010",
                    "nom": "Barakat",
                    "prenom": "Karim",
                    "poste": "Analyste financier",
                    "dateEmbauche": "2021-07-05",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-07-05",
                        "dateFin": null,
                        "salaire": 7500
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-06-01",
                            "dateFin": "2024-06-10",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 11,
                    "matricule": "EMP011",
                    "nom": "El Fassi",
                    "prenom": "Samir",
                    "poste": "Auditeur",
                    "dateEmbauche": "2020-05-20",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-05-20",
                        "dateFin": null,
                        "salaire": 8000
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-08-15",
                            "dateFin": "2024-08-18",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 12,
                    "matricule": "EMP012",
                    "nom": "Lahlou",
                    "prenom": "Nour",
                    "poste": "Auditeur",
                    "dateEmbauche": "2021-11-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-11-01",
                        "dateFin": null,
                        "salaire": 5800
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-05",
                            "dateFin": "2024-07-15",
                            "justifiee": true
                        },
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-09-01",
                            "dateFin": "2024-09-03",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 13,
                    "matricule": "EMP013",
                    "nom": "El Hajj",
                    "prenom": "Samira",
                    "poste": "Analyste financier",
                    "dateEmbauche": "2019-05-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2019-05-10",
                        "dateFin": null,
                        "salaire": 9500
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-10",
                            "dateFin": "2024-07-15",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 14,
                    "matricule": "EMP014",
                    "nom": "Fassi",
                    "prenom": "Amine",
                    "poste": "Community Manager",
                    "dateEmbauche": "2020-08-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-08-01",
                        "dateFin": null,
                        "salaire": 7200
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-03-05",
                            "dateFin": "2024-03-07",
                            "justifiee": true
                        }
                    ]
                }
            ]
        },
        {
            "id": 4,
            "nom": "Marketing",
            "responsable": {
                "id": 401,
                "nom": "Rifai",
                "prenom": "Laila",
                "poste": "Directrice Marketing",
                "dateEmbauche": "2017-02-12",
                "actif": true,
                "contrat": {
                    "type": "CDI",
                    "dateDebut": "2017-02-12",
                    "dateFin": null,
                    "salaire": 14000
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 15,
                    "matricule": "EMP015",
                    "nom": "Benjelloun",
                    "prenom": "Sara",
                    "poste": "Assistante Marketing",
                    "dateEmbauche": "2021-01-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-01-15",
                        "dateFin": null,
                        "salaire": 6000
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-06-20",
                            "dateFin": "2024-06-25",
                            "justifiee": true
                        },
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-08-10",
                            "dateFin": "2024-08-12",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 16,
                    "matricule": "EMP016",
                    "nom": "El Ghazi",
                    "prenom": "Omar",
                    "poste": "Designer",
                    "dateEmbauche": "2022-03-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2022-03-10",
                        "dateFin": null,
                        "salaire": 6800
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-05",
                            "dateFin": "2024-07-10",
                            "justifiee": true
                        }
                    ]
                }
            ]
        },
        {
            "id": 5,
            "nom": "Ventes",
            "responsable": {
                "id": 501,
                "nom": "Jabiri",
                "prenom": "Youssef",
                "poste": "Directeur des ventes",
                "dateEmbauche": "2016-04-01",
                "actif": true,
                "contrat": {
                    "type": "CDI",
                    "dateDebut": "2016-04-01",
                    "dateFin": null,
                    "salaire": 14500
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 17,
                    "matricule": "EMP017",
                    "nom": "Benali",
                    "prenom": "Rania",
                    "poste": "Commercial",
                    "dateEmbauche": "2020-07-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-07-10",
                        "dateFin": null,
                        "salaire": 7000
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-15",
                            "dateFin": "2024-07-20",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 18,
                    "matricule": "EMP018",
                    "nom": "El Ghazali",
                    "prenom": "Samir",
                    "poste": "Commercial",
                    "dateEmbauche": "2021-09-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-09-01",
                        "dateFin": null,
                        "salaire": 7200
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-05-05",
                            "dateFin": "2024-05-07",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 19,
                    "matricule": "EMP019",
                    "nom": "Rais",
                    "prenom": "Amal",
                    "poste": "Assistant commercial",
                    "dateEmbauche": "2022-02-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2022-02-15",
                        "dateFin": null,
                        "salaire": 5800
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-08-01",
                            "dateFin": "2024-08-05",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 20,
                    "matricule": "EMP020",
                    "nom": "El Yousfi",
                    "prenom": "Karim",
                    "poste": "Commercial",
                    "dateEmbauche": "2020-12-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-12-01",
                        "dateFin": null,
                        "salaire": 7100
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-06-10",
                            "dateFin": "2024-06-12",
                            "justifiee": true
                        },
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-10",
                            "dateFin": "2024-07-15",
                            "justifiee": true
                        }
                    ]
                }
            ]
        },
        {
            "id": 6,
            "nom": "Logistique",
            "responsable": {
                "id": 601,
                "nom": "Hamdi",
                "prenom": "Nour",
                "poste": "Directeur Logistique",
                "dateEmbauche": "2015-03-12",
                "actif": true,
                "contrat": {
                    "type": "CDI",
                    "dateDebut": "2015-03-12",
                    "dateFin": null,
                    "salaire": 13000
                },
                "absences": []
            },
            "employes": [
                {
                    "id": 21,
                    "matricule": "EMP021",
                    "nom": "Bouchaib",
                    "prenom": "Omar",
                    "poste": "Responsable Entrepôt",
                    "dateEmbauche": "2018-06-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2018-06-15",
                        "dateFin": null,
                        "salaire": 9000
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-05",
                            "dateFin": "2024-07-10",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 22,
                    "matricule": "EMP022",
                    "nom": "El Idrissi",
                    "prenom": "Salma",
                    "poste": "Magasinier",
                    "dateEmbauche": "2021-02-10",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2021-02-10",
                        "dateFin": null,
                        "salaire": 5800
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-05-15",
                            "dateFin": "2024-05-17",
                            "justifiee": false
                        }
                    ]
                },
                {
                    "id": 23,
                    "matricule": "EMP023",
                    "nom": "El Ghali",
                    "prenom": "Rachid",
                    "poste": "Magasinier",
                    "dateEmbauche": "2020-09-01",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2020-09-01",
                        "dateFin": null,
                        "salaire": 6000
                    },
                    "absences": [
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-06-20",
                            "dateFin": "2024-06-25",
                            "justifiee": true
                        }
                    ]
                },
                {
                    "id": 24,
                    "matricule": "EMP024",
                    "nom": "Benjelloun",
                    "prenom": "Sara",
                    "poste": "Assistant Logistique",
                    "dateEmbauche": "2022-01-15",
                    "actif": true,
                    "contrat": {
                        "type": "CDI",
                        "dateDebut": "2022-01-15",
                        "dateFin": null,
                        "salaire": 5400
                    },
                    "absences": [
                        {
                            "type": "Maladie",
                            "dateDebut": "2024-08-01",
                            "dateFin": "2024-08-03",
                            "justifiee": true
                        },
                        {
                            "type": "Congé annuel",
                            "dateDebut": "2024-07-10",
                            "dateFin": "2024-07-15",
                            "justifiee": true
                        }
                    ]
                }
            ]
        }
    ]
}