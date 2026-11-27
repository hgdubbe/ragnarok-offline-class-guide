export default [
  {
    "name": "Novice",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "First steps",
        "stats": "Choose the stats for your next job. STR and a little DEX help melee leveling. Save the rest if you plan to become a caster.",
        "skills": [
          {
            "name": "Basic Skill 9"
          },
          {
            "name": "First Aid"
          }
        ],
        "note": "Reach Job 10 before choosing your first job.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Novice"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 1,
            "name": "Basic Skill",
            "target": 9,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [],
    "serverName": "Novice",
    "alternateNames": []
  },
  {
    "name": "Swordman",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Bash leveling",
        "stats": "STR first, DEX until you hit reliably, then VIT. AGI is an option for a two-hand speed route.",
        "skills": [
          {
            "name": "Bash 10"
          },
          {
            "name": "Increase HP Recovery 10"
          },
          {
            "name": "Magnum Break 1+"
          },
          {
            "name": "Provoke and Endure"
          }
        ],
        "note": "Choose your sword mastery to match the weapon you will use.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Swordman"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 5,
            "name": "Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 4,
            "name": "Increase HP Recovery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 7,
            "name": "Magnum Break",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Swordman",
    "alternateNames": [
      "Swordsman"
    ]
  },
  {
    "name": "Mage",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Bolt caster",
        "stats": "INT first, DEX for casting, then VIT if you need survivability.",
        "skills": [
          {
            "name": "Fire Bolt 10"
          },
          {
            "name": "Fire Wall 10"
          },
          {
            "name": "Cold Bolt or Lightning Bolt"
          },
          {
            "name": "SP Recovery as needed"
          }
        ],
        "note": "Pick one primary bolt and keep points for the skills your next job requires.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Mage"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 19,
            "name": "Fire Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 17,
            "name": "Fire Ball",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                19,
                4
              ]
            ]
          },
          {
            "id": 10,
            "name": "Sight",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 18,
            "name": "Fire Wall",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                17,
                5
              ],
              [
                10,
                1
              ]
            ]
          },
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Mage",
    "alternateNames": []
  },
  {
    "name": "Archer",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Double Strafe",
        "stats": "DEX first, then AGI. Add INT if SP limits your shots.",
        "skills": [
          {
            "name": "Double Strafe 10"
          },
          {
            "name": "Owl's Eye 10"
          },
          {
            "name": "Vulture's Eye 10"
          },
          {
            "name": "Improve Concentration 10"
          }
        ],
        "note": "Arrow Shower and its prerequisites are the next priority if you want area damage.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Archer"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Archer",
    "alternateNames": []
  },
  {
    "name": "Acolyte",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Party support",
        "stats": "INT first, VIT for safety, DEX for casting.",
        "skills": [
          {
            "name": "Heal 10"
          },
          {
            "name": "Blessing 10"
          },
          {
            "name": "Increase AGI 10"
          },
          {
            "name": "Pneuma path"
          }
        ],
        "note": "Learn Ruwach, Teleport and Warp Portal to reach Pneuma.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Acolyte"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 29,
            "name": "Increase AGI",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                3
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 26,
            "name": "Teleport",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 27,
            "name": "Warp Portal",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                26,
                2
              ]
            ]
          },
          {
            "id": 25,
            "name": "Pneuma",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                27,
                4
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "INT",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "INT",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      },
      {
        "title": "Monk preparation",
        "stats": "STR and DEX first, then AGI for combos or INT for burst. Keep some VIT.",
        "skills": [
          {
            "name": "Divine Protection 10"
          },
          {
            "name": "Demon Bane 10"
          },
          {
            "name": "Blessing 10"
          },
          {
            "name": "Heal to taste"
          }
        ],
        "note": "Monk's Iron Hand needs Divine Protection and Demon Bane.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Acolyte"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Acolyte",
    "alternateNames": []
  },
  {
    "name": "Merchant",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Melee leveling",
        "stats": "STR first, some DEX for hits, then VIT or AGI.",
        "skills": [
          {
            "name": "Enlarge Weight Limit"
          },
          {
            "name": "Pushcart 10"
          },
          {
            "name": "Mammonite if you can afford its cost"
          },
          {
            "name": "Cart Revolution quest"
          }
        ],
        "note": "Discount, Overcharge, and Vending use points that could go into combat.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Merchant"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 36,
            "name": "Enlarge Weight Limit",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 39,
            "name": "Pushcart",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                36,
                5
              ]
            ]
          },
          {
            "id": 42,
            "name": "Mammonite",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Merchant",
    "alternateNames": []
  },
  {
    "name": "Thief",
    "category": "Novice and first jobs",
    "builds": [
      {
        "title": "Dagger leveling",
        "stats": "AGI and STR first, then DEX for accuracy. Add VIT later if you fight packs.",
        "skills": [
          {
            "name": "Double Attack 10"
          },
          {
            "name": "Improve Dodge 10"
          },
          {
            "name": "Steal"
          },
          {
            "name": "Hiding"
          }
        ],
        "note": "Keep the points needed for your next job's poison or stealth prerequisites.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Thief"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 48,
            "name": "Double Attack",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 49,
            "name": "Improve Dodge",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "AGI",
            40
          ],
          [
            "STR",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "AGI",
            70
          ],
          [
            "STR",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            90
          ],
          [
            "STR",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "AGI",
            99
          ],
          [
            "STR",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Thief",
    "alternateNames": []
  },
  {
    "name": "Knight",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Two-handed sword",
        "stats": "STR and AGI are the main investments. Add DEX for hits and VIT before taking on packs.",
        "skills": [
          {
            "name": "Twohand Quicken 10"
          },
          {
            "name": "Bowling Bash 10"
          },
          {
            "name": "Counter Attack 5"
          }
        ],
        "note": "Pick up the Bowling Bash prerequisites before spending on optional skills.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Knight"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 2,
            "name": "Sword Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3,
            "name": "Two-Handed Sword Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2,
                1
              ]
            ]
          },
          {
            "id": 60,
            "name": "Twohand Quicken",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                1
              ]
            ]
          },
          {
            "id": 5,
            "name": "Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 7,
            "name": "Magnum Break",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ]
            ]
          },
          {
            "id": 61,
            "name": "Counter Attack",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                1
              ]
            ]
          },
          {
            "id": 62,
            "name": "Bowling Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                10
              ],
              [
                7,
                3
              ],
              [
                3,
                5
              ],
              [
                60,
                10
              ],
              [
                61,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Spear and shield",
        "stats": "STR and VIT first, then enough DEX for accuracy.",
        "skills": [
          {
            "name": "Pierce 10"
          },
          {
            "name": "Spear Mastery"
          },
          {
            "name": "Peco Peco Ride and Cavalier Mastery"
          },
          {
            "name": "Brandish Spear for packs"
          }
        ],
        "note": "Pierce is strongest against large targets. A one-handed spear allows a shield.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Knight"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 56,
            "name": "Pierce",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                1
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 63,
            "name": "Peco Peco Riding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ]
            ]
          },
          {
            "id": 64,
            "name": "Cavalier Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ]
            ]
          },
          {
            "id": 58,
            "name": "Spear Stab",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                56,
                5
              ]
            ]
          },
          {
            "id": 57,
            "name": "Brandish Spear",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ],
              [
                58,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Swordman"
    ],
    "serverName": "Knight",
    "alternateNames": []
  },
  {
    "name": "Crusader",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Holy Cross",
        "stats": "STR and DEX for physical damage, then VIT. Add INT if SP is the bottleneck.",
        "skills": [
          {
            "name": "Holy Cross 10"
          },
          {
            "name": "Spear Quicken for a two-handed spear"
          },
          {
            "name": "Faith for holy resistance"
          }
        ],
        "note": "A shield and a two-handed spear are different loadouts.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Crusader"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 248,
            "name": "Faith",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 253,
            "name": "Holy Cross",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                7
              ]
            ]
          },
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 258,
            "name": "Spear Quicken",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Grand Cross",
        "stats": "INT first, then VIT and STR. Reserve DEX for your casting needs.",
        "skills": [
          {
            "name": "Faith 10"
          },
          {
            "name": "Grand Cross 10"
          },
          {
            "name": "Heal if following its branch"
          }
        ],
        "note": "Grand Cross hurts the caster. Bring HP recovery and learn the cast timing.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Crusader"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 248,
            "name": "Faith",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 253,
            "name": "Holy Cross",
            "target": 6,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                7
              ]
            ]
          },
          {
            "id": 254,
            "name": "Grand Cross",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                253,
                6
              ],
              [
                248,
                10
              ]
            ]
          },
          {
            "id": 35,
            "name": "Cure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                5
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                35,
                1
              ]
            ]
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                5
              ],
              [
                248,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "INT",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "STR",
            35
          ],
          [
            "DEX",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "INT",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "STR",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Swordman"
    ],
    "serverName": "Crusader",
    "alternateNames": []
  },
  {
    "name": "Wizard",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Area magic",
        "stats": "INT and DEX first. Add VIT if survival is more useful than squeezing out damage.",
        "skills": [
          {
            "name": "Storm Gust"
          },
          {
            "name": "Jupitel Thunder 10"
          },
          {
            "name": "Quagmire"
          },
          {
            "name": "one additional element"
          }
        ],
        "note": "Storm Gust at a low level is useful for fast crowd control. Keep Mage Fire Wall for solo kiting.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Wizard"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 15,
            "name": "Frost Diver",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                14,
                5
              ]
            ]
          },
          {
            "id": 11,
            "name": "Napalm Beat",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 20,
            "name": "Lightning Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 84,
            "name": "Jupitel Thunder",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                11,
                1
              ],
              [
                20,
                1
              ]
            ]
          },
          {
            "id": 89,
            "name": "Storm Gust",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                15,
                1
              ],
              [
                84,
                3
              ]
            ]
          },
          {
            "id": 16,
            "name": "Stone Curse",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 90,
            "name": "Earth Spike",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                16,
                1
              ]
            ]
          },
          {
            "id": 91,
            "name": "Heaven's Drive",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                90,
                3
              ]
            ]
          },
          {
            "id": 92,
            "name": "Quagmire",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                91,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Mage"
    ],
    "serverName": "Wizard",
    "alternateNames": []
  },
  {
    "name": "Sage",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Bolt or field support",
        "stats": "INT and DEX for casting. Choose AGI for auto-spell or extra VIT for party support.",
        "skills": [
          {
            "name": "Free Cast"
          },
          {
            "name": "Auto Spell for solo bolts, or Land Protector and Dispel for support"
          }
        ],
        "note": "Pick the Auto Spell or field branch before spending heavily in both.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Sage"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 274,
            "name": "Study",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 275,
            "name": "Cast Cancel",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                274,
                2
              ]
            ]
          },
          {
            "id": 278,
            "name": "Free Cast",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                275,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Mage"
    ],
    "serverName": "Sage",
    "alternateNames": []
  },
  {
    "name": "Hunter",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Bow damage",
        "stats": "DEX first, then AGI. Add INT for SP and some VIT if needed.",
        "skills": [
          {
            "name": "Double Strafe 10"
          },
          {
            "name": "Improve Concentration 10"
          },
          {
            "name": "Ankle Snare"
          },
          {
            "name": "Beast Bane"
          }
        ],
        "note": "Use the right elemental arrows and save traps for tougher enemies.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 126,
            "name": "Beast Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Falcon",
        "stats": "AGI and DEX are the base. Add LUK for auto-Blitz and INT for falcon damage.",
        "skills": [
          {
            "name": "Falconry Mastery"
          },
          {
            "name": "Blitz Beat 5"
          },
          {
            "name": "Steel Crow 10"
          },
          {
            "name": "Ankle Snare"
          }
        ],
        "note": "Bring a falcon. LUK matters for the automatic trigger.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 126,
            "name": "Beast Bane",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 127,
            "name": "Falconry Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                126,
                1
              ]
            ]
          },
          {
            "id": 129,
            "name": "Blitz Beat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                127,
                1
              ]
            ]
          },
          {
            "id": 128,
            "name": "Steel Crow",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                129,
                5
              ]
            ]
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "AGI",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "AGI",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "LUK",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "AGI",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "AGI",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "LUK",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Trapper",
        "stats": "DEX and INT first, then VIT for taking hits while setting traps.",
        "skills": [
          {
            "name": "Land Mine"
          },
          {
            "name": "Blast Mine"
          },
          {
            "name": "Claymore Trap"
          },
          {
            "name": "Ankle Snare"
          },
          {
            "name": "Remove Trap"
          }
        ],
        "note": "Carry Trap items and choose damage elements to match your targets.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 116,
            "name": "Land Mine",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 120,
            "name": "Flasher",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 119,
            "name": "Sandman",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                120,
                1
              ]
            ]
          },
          {
            "id": 121,
            "name": "Freezing Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                120,
                1
              ]
            ]
          },
          {
            "id": 122,
            "name": "Blast Mine",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                116,
                1
              ],
              [
                119,
                1
              ],
              [
                121,
                1
              ]
            ]
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 118,
            "name": "Shockwave Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                117,
                1
              ]
            ]
          },
          {
            "id": 123,
            "name": "Claymore Trap",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                118,
                1
              ],
              [
                122,
                1
              ]
            ]
          },
          {
            "id": 124,
            "name": "Remove Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                116,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Archer"
    ],
    "serverName": "Hunter",
    "alternateNames": []
  },
  {
    "name": "Bard",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Party songs",
        "stats": "DEX and INT first, then VIT or AGI.",
        "skills": [
          {
            "name": "Musical Lesson"
          },
          {
            "name": "Poem of Bragi"
          },
          {
            "name": "Music Strike"
          },
          {
            "name": "Encore"
          }
        ],
        "note": "Bragi is the priority for a caster party. Keep Double Strafe for solo bow leveling.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Bard"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 315,
            "name": "Music Lessons",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 304,
            "name": "Amp",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 317,
            "name": "Unchained Serenade",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                315,
                1
              ],
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 321,
            "name": "Poem of Bragi",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                317,
                3
              ]
            ]
          },
          {
            "id": 305,
            "name": "Encore",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                304,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Archer"
    ],
    "serverName": "Bard",
    "alternateNames": []
  },
  {
    "name": "Dancer",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Party dances",
        "stats": "DEX and INT first, then VIT or AGI.",
        "skills": [
          {
            "name": "Dance Lesson"
          },
          {
            "name": "Service for You"
          },
          {
            "name": "Throw Arrow"
          },
          {
            "name": "Encore"
          }
        ],
        "note": "Service for You is a party SP tool. Keep Double Strafe for solo bow leveling.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Dancer"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 323,
            "name": "Dance Lessons",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 304,
            "name": "Amp",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 325,
            "name": "Hip Shaker",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                323,
                1
              ],
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 330,
            "name": "Service for You",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                325,
                3
              ]
            ]
          },
          {
            "id": 324,
            "name": "Throw Arrow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                323,
                3
              ]
            ]
          },
          {
            "id": 305,
            "name": "Encore",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                304,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Archer"
    ],
    "serverName": "Dancer",
    "alternateNames": []
  },
  {
    "name": "Priest",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Full support",
        "stats": "INT for healing and SP, then DEX for casting and VIT for survival.",
        "skills": [
          {
            "name": "Magnificat"
          },
          {
            "name": "Resurrection"
          },
          {
            "name": "Kyrie Eleison"
          },
          {
            "name": "Aspersio"
          },
          {
            "name": "Heal and Blessing from Acolyte"
          }
        ],
        "note": "Choose Safety Wall or Sanctuary if your group needs that branch.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Priest"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 74,
            "name": "Magnificat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 72,
            "name": "Status Recovery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 9,
            "name": "Increase SP Recovery",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 54,
            "name": "Resurrection",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                72,
                1
              ],
              [
                9,
                4
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 33,
            "name": "Angelus",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 73,
            "name": "Kyrie Eleison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                2
              ]
            ]
          },
          {
            "id": 31,
            "name": "Aqua Benedicta",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 66,
            "name": "Impositio Manus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 68,
            "name": "Aspersio",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                31,
                1
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Undead leveling",
        "stats": "INT first, then DEX and VIT. LUK is useful if you focus on Turn Undead.",
        "skills": [
          {
            "name": "Turn Undead or Magnus Exorcismus"
          },
          {
            "name": "Magnificat"
          },
          {
            "name": "Resurrection"
          }
        ],
        "note": "Choose the undead leveling branch that matches your skill points and targets.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Priest"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 72,
            "name": "Status Recovery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 9,
            "name": "Increase SP Recovery",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 54,
            "name": "Resurrection",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                72,
                1
              ],
              [
                9,
                4
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 76,
            "name": "Lex Divina",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 77,
            "name": "Turn Undead",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                54,
                1
              ],
              [
                76,
                3
              ]
            ]
          },
          {
            "id": 74,
            "name": "Magnificat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "LUK",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "LUK",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Acolyte"
    ],
    "serverName": "Priest",
    "alternateNames": []
  },
  {
    "name": "Monk",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Combo fighter",
        "stats": "STR and AGI first, enough DEX for hits, then VIT or INT.",
        "skills": [
          {
            "name": "Iron Hand"
          },
          {
            "name": "Triple Attack"
          },
          {
            "name": "Chain Combo"
          },
          {
            "name": "Combo Finish"
          },
          {
            "name": "Call Spirits"
          }
        ],
        "note": "Build the combo chain in order. Keep a way to restore SP.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Monk"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 259,
            "name": "Iron Fists",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          {
            "id": 261,
            "name": "Summon Spirit Sphere",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                2
              ]
            ]
          },
          {
            "id": 265,
            "name": "Dodge",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 263,
            "name": "Raging Trifecta Blow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 272,
            "name": "Raging Quadruple Blow",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                263,
                5
              ]
            ]
          },
          {
            "id": 273,
            "name": "Combo Finish",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                272,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Asura burst",
        "stats": "STR and INT first, enough DEX to cast, then VIT.",
        "skills": [
          {
            "name": "Call Spirits 5"
          },
          {
            "name": "Fury"
          },
          {
            "name": "Guillotine Fist"
          },
          {
            "name": "Occult Impaction"
          }
        ],
        "note": "Guillotine Fist consumes SP. Build for a strong burst you can recover from.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Monk"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 259,
            "name": "Iron Fists",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          {
            "id": 261,
            "name": "Summon Spirit Sphere",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                2
              ]
            ]
          },
          {
            "id": 262,
            "name": "Absorb Spirit Sphere",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 270,
            "name": "Fury",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                262,
                1
              ]
            ]
          },
          {
            "id": 266,
            "name": "Occult Impaction",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 267,
            "name": "Throw Spirit Sphere",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                266,
                3
              ]
            ]
          },
          {
            "id": 271,
            "name": "Guillotine Fist",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                270,
                3
              ],
              [
                267,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Acolyte"
    ],
    "serverName": "Monk",
    "alternateNames": []
  },
  {
    "name": "Blacksmith",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Battle smith",
        "stats": "STR and DEX first, then AGI for attacks or VIT for packs.",
        "skills": [
          {
            "name": "Weapon Research 10"
          },
          {
            "name": "Adrenaline Rush"
          },
          {
            "name": "Weapon Perfection"
          },
          {
            "name": "Power-Thrust"
          },
          {
            "name": "Maximize Power"
          }
        ],
        "note": "Choose a weapon that benefits from your attack-speed buff.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Blacksmith"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 110,
            "name": "Hammer Fall",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 111,
            "name": "Adrenaline Rush",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                110,
                2
              ]
            ]
          },
          {
            "id": 105,
            "name": "Hilt Binding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 107,
            "name": "Weaponry Research",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                105,
                1
              ]
            ]
          },
          {
            "id": 112,
            "name": "Weapon Perfection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                107,
                2
              ],
              [
                111,
                2
              ]
            ]
          },
          {
            "id": 113,
            "name": "Power-Thrust",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                111,
                3
              ]
            ]
          },
          {
            "id": 114,
            "name": "Maximize Power",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                112,
                3
              ],
              [
                113,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Merchant"
    ],
    "serverName": "Blacksmith",
    "alternateNames": []
  },
  {
    "name": "Alchemist",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Homunculus and cart",
        "stats": "STR for cart damage and carrying, DEX for reliable hits, then VIT or AGI.",
        "skills": [
          {
            "name": "Learning Potion"
          },
          {
            "name": "Potion Pitcher"
          },
          {
            "name": "Homunculus skills via Bioethics"
          }
        ],
        "note": "Keep Cart Revolution for leveling. The Homunculus needs the prerequisite quest.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Alchemist"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 227,
            "name": "Learning Potion",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 228,
            "name": "Prepare Potion",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                227,
                5
              ]
            ]
          },
          {
            "id": 231,
            "name": "Potion Pitcher",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                228,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Merchant"
    ],
    "serverName": "Alchemist",
    "alternateNames": []
  },
  {
    "name": "Assassin",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Katar",
        "stats": "STR and AGI first, DEX for accuracy, then LUK if building for crit.",
        "skills": [
          {
            "name": "Katar Mastery"
          },
          {
            "name": "Sonic Blow 10"
          },
          {
            "name": "Grimtooth"
          },
          {
            "name": "Enchant Poison"
          }
        ],
        "note": "Sonic Blow needs a katar. Separate crit auto-attacks from skill damage when choosing gear.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Assassin"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 134,
            "name": "Katar Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 136,
            "name": "Sonic Blow",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                134,
                4
              ]
            ]
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 135,
            "name": "Cloaking",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                2
              ]
            ]
          },
          {
            "id": 137,
            "name": "Grimtooth",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                135,
                2
              ],
              [
                136,
                5
              ]
            ]
          },
          {
            "id": 52,
            "name": "Envenom",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 138,
            "name": "Enchant Poison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "LUK",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "LUK",
            75
          ]
        ]
      },
      {
        "title": "Dual daggers",
        "stats": "STR and AGI first, then DEX and some VIT.",
        "skills": [
          {
            "name": "Right Hand Mastery"
          },
          {
            "name": "Left Hand Mastery"
          },
          {
            "name": "Enchant Poison"
          },
          {
            "name": "Double Attack from Thief"
          }
        ],
        "note": "Use the dagger setup for single-target damage.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Assassin"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 132,
            "name": "Right Hand Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 133,
            "name": "Left Hand Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                132,
                2
              ]
            ]
          },
          {
            "id": 52,
            "name": "Envenom",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 138,
            "name": "Enchant Poison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                1
              ]
            ]
          },
          {
            "id": 48,
            "name": "Double Attack",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Thief"
    ],
    "serverName": "Assassin",
    "alternateNames": []
  },
  {
    "name": "Rogue",
    "category": "Second jobs",
    "builds": [
      {
        "title": "Dagger farming",
        "stats": "STR and AGI first, add DEX for hits and VIT as needed.",
        "skills": [
          {
            "name": "Snatcher"
          },
          {
            "name": "Steal Coin for utility"
          },
          {
            "name": "Sword Mastery"
          },
          {
            "name": "Plagiarism if you want a copied skill"
          }
        ],
        "note": "Keep Steal from Thief. Use bow skills only on a bow build.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Rogue"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 50,
            "name": "Steal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 210,
            "name": "Snatcher",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                1
              ]
            ]
          },
          {
            "id": 2,
            "name": "Sword Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 211,
            "name": "Mug",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                210,
                4
              ]
            ]
          },
          {
            "id": 212,
            "name": "Back Stab",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                4
              ]
            ]
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 213,
            "name": "Stalk",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                1
              ]
            ]
          },
          {
            "id": 214,
            "name": "Sightless Mind",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                2
              ],
              [
                213,
                2
              ]
            ]
          },
          {
            "id": 219,
            "name": "Plagiarism",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                4
              ],
              [
                214,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Bow and copied skills",
        "stats": "DEX first, AGI for bow speed, and INT if your copied skill uses it.",
        "skills": [
          {
            "name": "Vulture's Eye"
          },
          {
            "name": "Double Strafe"
          },
          {
            "name": "Plagiarism"
          },
          {
            "name": "Back Stab if your weapon supports your plan"
          }
        ],
        "note": "Pick the copied skill before committing stats.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Rogue"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                10
              ]
            ]
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 210,
            "name": "Snatcher",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                1
              ]
            ]
          },
          {
            "id": 211,
            "name": "Mug",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                210,
                4
              ]
            ]
          },
          {
            "id": 212,
            "name": "Back Stab",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                4
              ]
            ]
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 213,
            "name": "Stalk",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                1
              ]
            ]
          },
          {
            "id": 214,
            "name": "Sightless Mind",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                2
              ],
              [
                213,
                2
              ]
            ]
          },
          {
            "id": 219,
            "name": "Plagiarism",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                4
              ],
              [
                214,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Thief"
    ],
    "serverName": "Rogue",
    "alternateNames": []
  },
  {
    "name": "Super Novice",
    "category": "Expanded",
    "builds": [
      {
        "title": "Physical hybrid",
        "stats": "STR and AGI first, enough DEX for hits, then VIT.",
        "skills": [
          {
            "name": "Double Attack"
          },
          {
            "name": "Improve Dodge"
          },
          {
            "name": "Bash"
          },
          {
            "name": "Blessing"
          },
          {
            "name": "Increase AGI"
          }
        ],
        "note": "Pick skills from a few compatible branches. Keep points for their prerequisites.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Super_Novice"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 48,
            "name": "Double Attack",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 49,
            "name": "Improve Dodge",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 5,
            "name": "Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 29,
            "name": "Increase AGI",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Bolt caster",
        "stats": "INT then DEX, with VIT if you need survival.",
        "skills": [
          {
            "name": "Fire Bolt"
          },
          {
            "name": "Fire Wall"
          },
          {
            "name": "Blessing"
          },
          {
            "name": "Heal"
          },
          {
            "name": "an alternative bolt"
          }
        ],
        "note": "Prioritize the offense and support you will actually use.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Super_Novice"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 19,
            "name": "Fire Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 17,
            "name": "Fire Ball",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                19,
                4
              ]
            ]
          },
          {
            "id": 10,
            "name": "Sight",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 18,
            "name": "Fire Wall",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                17,
                5
              ],
              [
                10,
                1
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Supernovice",
    "alternateNames": []
  },
  {
    "name": "TaeKwon Kid",
    "category": "Expanded",
    "builds": [
      {
        "title": "Kick leveling",
        "stats": "STR and AGI first, enough DEX to hit, then VIT.",
        "skills": [
          {
            "name": "Running"
          },
          {
            "name": "Peaceful Break and Happy Break"
          },
          {
            "name": "choose a stance and its matching kick"
          },
          {
            "name": "Mild Wind"
          }
        ],
        "note": "Match elements with Mild Wind. A stance and its kick need to be learned together.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/TaeKwon_Kid"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 411,
            "name": "Running",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 422,
            "name": "Peaceful Break",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 423,
            "name": "Happy Break",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Taekwon",
    "alternateNames": [
      "Taekwon",
      "TaeKwon Boy",
      "TaeKwon Girl"
    ]
  },
  {
    "name": "Star Gladiator",
    "category": "Expanded",
    "builds": [
      {
        "title": "Marked-target farmer",
        "stats": "STR first, enough DEX to hit, then AGI or VIT for your targets.",
        "skills": [
          {
            "name": "Heat skills"
          },
          {
            "name": "choose corresponding Wrath and Blessing skills"
          },
          {
            "name": "Feeling and Hatred"
          }
        ],
        "note": "Read the map and target assignment rules before marking a favorite.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/TaeKwon_Master"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 427,
            "name": "Feeling the Sun Moon and Stars",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 428,
            "name": "Warmth of the Sun",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                427,
                1
              ]
            ]
          },
          {
            "id": 434,
            "name": "Hatred of the Sun Moon and Stars",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 435,
            "name": "Anger of the Sun",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                434,
                1
              ]
            ]
          },
          {
            "id": 438,
            "name": "Blessing of the Sun",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                427,
                1
              ],
              [
                434,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "TaeKwon Kid"
    ],
    "serverName": "Star_Gladiator",
    "alternateNames": [
      "TaeKwon Master"
    ]
  },
  {
    "name": "Soul Linker",
    "category": "Expanded",
    "builds": [
      {
        "title": "Esma caster",
        "stats": "INT and DEX first, then VIT for safety.",
        "skills": [
          {
            "name": "Esma"
          },
          {
            "name": "its Estin and Estun prerequisites"
          },
          {
            "name": "Kaahi or Kaizel for utility"
          }
        ],
        "note": "Esma is for monsters. Choose only the class links your party needs.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Soul_Linker"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 449,
            "name": "Spirit of the Sage",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 453,
            "name": "Spirit of the Wizard",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                449,
                1
              ]
            ]
          },
          {
            "id": 467,
            "name": "Estin",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                453,
                1
              ]
            ]
          },
          {
            "id": 468,
            "name": "Estun",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                453,
                1
              ]
            ]
          },
          {
            "id": 469,
            "name": "Esma",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                467,
                7
              ],
              [
                468,
                7
              ]
            ]
          },
          {
            "id": 447,
            "name": "Spirit of the Monk",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 454,
            "name": "Spirit of the Priest",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                447,
                1
              ]
            ]
          },
          {
            "id": 450,
            "name": "Spirit of the Crusader",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 463,
            "name": "Kaahi",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                454,
                1
              ],
              [
                450,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "TaeKwon Kid"
    ],
    "serverName": "Soul_Linker",
    "alternateNames": []
  },
  {
    "name": "Ninja",
    "category": "Expanded",
    "builds": [
      {
        "title": "Elemental caster",
        "stats": "INT and DEX first, then VIT for when you are caught.",
        "skills": [
          {
            "name": "Ninja Mastery"
          },
          {
            "name": "Flaming Petals"
          },
          {
            "name": "Crimson Fire Blossom"
          },
          {
            "name": "Cicada Skin Shed"
          }
        ],
        "note": "Focus your early points on one element and bring its catalyst.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Ninja"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 533,
            "name": "Ninja Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 534,
            "name": "Flaming Petals",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                533,
                1
              ]
            ]
          },
          {
            "id": 535,
            "name": "Crimson Fire Blossom",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                534,
                5
              ]
            ]
          },
          {
            "id": 527,
            "name": "Improvised Defense",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 529,
            "name": "Shadow Leap",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                527,
                1
              ]
            ]
          },
          {
            "id": 531,
            "name": "Cicada Skin Shed",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                529,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Throwing",
        "stats": "STR and DEX first, then VIT.",
        "skills": [
          {
            "name": "Throw Shuriken"
          },
          {
            "name": "Throw Kunai"
          },
          {
            "name": "Throw Huuma Shuriken if using that weapon"
          },
          {
            "name": "Cicada Skin Shed"
          }
        ],
        "note": "Choose the throwing route your weapons and consumables support.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Ninja"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 522,
            "name": "Shuriken Training",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 523,
            "name": "Throw Shuriken",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                522,
                1
              ]
            ]
          },
          {
            "id": 524,
            "name": "Throw Kunai",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                523,
                5
              ]
            ]
          },
          {
            "id": 525,
            "name": "Throw Huuma Shuriken",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                522,
                5
              ],
              [
                524,
                5
              ]
            ]
          },
          {
            "id": 527,
            "name": "Improvised Defense",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 529,
            "name": "Shadow Leap",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                527,
                1
              ]
            ]
          },
          {
            "id": 531,
            "name": "Cicada Skin Shed",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                529,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Ninja",
    "alternateNames": []
  },
  {
    "name": "Gunslinger",
    "category": "Expanded",
    "builds": [
      {
        "title": "Revolver",
        "stats": "DEX first, AGI for attacks or VIT for close-range Desperado, then INT for SP.",
        "skills": [
          {
            "name": "Single Action"
          },
          {
            "name": "Snake Eye"
          },
          {
            "name": "Rapid Shower"
          },
          {
            "name": "Desperado"
          }
        ],
        "note": "Revolvers support both skills. Carry enough ammunition.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Gunslinger"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 509,
            "name": "Single Action",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 510,
            "name": "Snake Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 511,
            "name": "Chain Action",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                509,
                1
              ]
            ]
          },
          {
            "id": 515,
            "name": "Rapid Shower",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                511,
                3
              ]
            ]
          },
          {
            "id": 516,
            "name": "Desperado",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                515,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Rifle",
        "stats": "DEX first, then INT and VIT. Add AGI if you mainly use basic shots.",
        "skills": [
          {
            "name": "Single Action"
          },
          {
            "name": "Snake Eye"
          },
          {
            "name": "Tracking"
          },
          {
            "name": "Piercing Shot"
          }
        ],
        "note": "Rifle skills trade speed or area coverage for ranged damage.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Gunslinger"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 509,
            "name": "Single Action",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 510,
            "name": "Snake Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 512,
            "name": "Tracking",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                509,
                5
              ]
            ]
          },
          {
            "id": 514,
            "name": "Piercing Shot",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                512,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Gunslinger",
    "alternateNames": []
  },
  {
    "name": "High Novice",
    "category": "Transcendent",
    "builds": [
      {
        "title": "First steps",
        "stats": "Choose the stats for your next job. STR and a little DEX help melee leveling. Save the rest if you plan to become a caster.",
        "skills": [
          {
            "name": "Basic Skill 9"
          },
          {
            "name": "First Aid"
          }
        ],
        "note": "Reach Job 10 before choosing your first job.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Novice"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 1,
            "name": "Basic Skill",
            "target": 9,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Novice"
    ],
    "serverName": "Novice_High",
    "alternateNames": []
  },
  {
    "name": "High Swordman",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Bash leveling",
        "stats": "STR first, DEX until you hit reliably, then VIT. AGI is an option for a two-hand speed route.",
        "skills": [
          {
            "name": "Bash 10"
          },
          {
            "name": "Increase HP Recovery 10"
          },
          {
            "name": "Magnum Break 1+"
          },
          {
            "name": "Provoke and Endure"
          }
        ],
        "note": "Choose your sword mastery to match the weapon you will use.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Swordman"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 5,
            "name": "Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 4,
            "name": "Increase HP Recovery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 7,
            "name": "Magnum Break",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Swordman"
    ],
    "serverName": "Swordman_High",
    "alternateNames": [
      "High Swordsman"
    ]
  },
  {
    "name": "High Mage",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Bolt caster",
        "stats": "INT first, DEX for casting, then VIT if you need survivability.",
        "skills": [
          {
            "name": "Fire Bolt 10"
          },
          {
            "name": "Fire Wall 10"
          },
          {
            "name": "Cold Bolt or Lightning Bolt"
          },
          {
            "name": "SP Recovery as needed"
          }
        ],
        "note": "Pick one primary bolt and keep points for the skills your next job requires.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Mage"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 19,
            "name": "Fire Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 17,
            "name": "Fire Ball",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                19,
                4
              ]
            ]
          },
          {
            "id": 10,
            "name": "Sight",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 18,
            "name": "Fire Wall",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                17,
                5
              ],
              [
                10,
                1
              ]
            ]
          },
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Mage"
    ],
    "serverName": "Mage_High",
    "alternateNames": []
  },
  {
    "name": "High Archer",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Double Strafe",
        "stats": "DEX first, then AGI. Add INT if SP limits your shots.",
        "skills": [
          {
            "name": "Double Strafe 10"
          },
          {
            "name": "Owl's Eye 10"
          },
          {
            "name": "Vulture's Eye 10"
          },
          {
            "name": "Improve Concentration 10"
          }
        ],
        "note": "Arrow Shower and its prerequisites are the next priority if you want area damage.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Archer"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Archer"
    ],
    "serverName": "Archer_High",
    "alternateNames": []
  },
  {
    "name": "High Acolyte",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Party support",
        "stats": "INT first, VIT for safety, DEX for casting.",
        "skills": [
          {
            "name": "Heal 10"
          },
          {
            "name": "Blessing 10"
          },
          {
            "name": "Increase AGI 10"
          },
          {
            "name": "Pneuma path"
          }
        ],
        "note": "Learn Ruwach, Teleport and Warp Portal to reach Pneuma.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Acolyte"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 29,
            "name": "Increase AGI",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                3
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 26,
            "name": "Teleport",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 27,
            "name": "Warp Portal",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                26,
                2
              ]
            ]
          },
          {
            "id": 25,
            "name": "Pneuma",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                27,
                4
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "INT",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "INT",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      },
      {
        "title": "Monk preparation",
        "stats": "STR and DEX first, then AGI for combos or INT for burst. Keep some VIT.",
        "skills": [
          {
            "name": "Divine Protection 10"
          },
          {
            "name": "Demon Bane 10"
          },
          {
            "name": "Blessing 10"
          },
          {
            "name": "Heal to taste"
          }
        ],
        "note": "Monk's Iron Hand needs Divine Protection and Demon Bane.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Acolyte"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Acolyte"
    ],
    "serverName": "Acolyte_High",
    "alternateNames": []
  },
  {
    "name": "High Merchant",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Melee leveling",
        "stats": "STR first, some DEX for hits, then VIT or AGI.",
        "skills": [
          {
            "name": "Enlarge Weight Limit"
          },
          {
            "name": "Pushcart 10"
          },
          {
            "name": "Mammonite if you can afford its cost"
          },
          {
            "name": "Cart Revolution quest"
          }
        ],
        "note": "Discount, Overcharge, and Vending use points that could go into combat.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Merchant"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 36,
            "name": "Enlarge Weight Limit",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 39,
            "name": "Pushcart",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                36,
                5
              ]
            ]
          },
          {
            "id": 42,
            "name": "Mammonite",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Merchant"
    ],
    "serverName": "Merchant_High",
    "alternateNames": []
  },
  {
    "name": "High Thief",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Dagger leveling",
        "stats": "AGI and STR first, then DEX for accuracy. Add VIT later if you fight packs.",
        "skills": [
          {
            "name": "Double Attack 10"
          },
          {
            "name": "Improve Dodge 10"
          },
          {
            "name": "Steal"
          },
          {
            "name": "Hiding"
          }
        ],
        "note": "Keep the points needed for your next job's poison or stealth prerequisites.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Thief"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 48,
            "name": "Double Attack",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 49,
            "name": "Improve Dodge",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "AGI",
            40
          ],
          [
            "STR",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "AGI",
            70
          ],
          [
            "STR",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            90
          ],
          [
            "STR",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "AGI",
            99
          ],
          [
            "STR",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Thief"
    ],
    "serverName": "Thief_High",
    "alternateNames": []
  },
  {
    "name": "Lord Knight",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Two-handed sword",
        "stats": "STR and AGI are the main investments. Add DEX for hits and VIT before taking on packs.",
        "skills": [
          {
            "name": "Twohand Quicken 10"
          },
          {
            "name": "Bowling Bash 10"
          },
          {
            "name": "Counter Attack 5"
          },
          {
            "name": "Aura Blade"
          },
          {
            "name": "Concentration"
          },
          {
            "name": "Parrying for two-hand sword or Spiral Pierce for spear"
          }
        ],
        "note": "Pick up the Bowling Bash prerequisites before spending on optional skills. Berserk is a specialized option, so check the restrictions before building around it.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Knight"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 2,
            "name": "Sword Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3,
            "name": "Two-Handed Sword Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2,
                1
              ]
            ]
          },
          {
            "id": 60,
            "name": "Twohand Quicken",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                1
              ]
            ]
          },
          {
            "id": 5,
            "name": "Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 7,
            "name": "Magnum Break",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ]
            ]
          },
          {
            "id": 61,
            "name": "Counter Attack",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                1
              ]
            ]
          },
          {
            "id": 62,
            "name": "Bowling Bash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                10
              ],
              [
                7,
                3
              ],
              [
                3,
                5
              ],
              [
                60,
                10
              ],
              [
                61,
                5
              ]
            ]
          },
          {
            "id": 355,
            "name": "Aura Blade",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ],
              [
                7,
                5
              ],
              [
                3,
                5
              ]
            ]
          },
          {
            "id": 4,
            "name": "Increase HP Recovery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 63,
            "name": "Peco Peco Riding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ]
            ]
          },
          {
            "id": 357,
            "name": "Concentration",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                4,
                5
              ],
              [
                55,
                5
              ],
              [
                63,
                1
              ]
            ]
          },
          {
            "id": 356,
            "name": "Parrying",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                10
              ],
              [
                6,
                5
              ],
              [
                60,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Spear and shield",
        "stats": "STR and VIT first, then enough DEX for accuracy.",
        "skills": [
          {
            "name": "Pierce 10"
          },
          {
            "name": "Spear Mastery"
          },
          {
            "name": "Peco Peco Ride and Cavalier Mastery"
          },
          {
            "name": "Brandish Spear for packs"
          },
          {
            "name": "Aura Blade"
          },
          {
            "name": "Concentration"
          },
          {
            "name": "Parrying for two-hand sword or Spiral Pierce for spear"
          }
        ],
        "note": "Pierce is strongest against large targets. A one-handed spear allows a shield. Berserk is a specialized option, so check the restrictions before building around it.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Knight"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 56,
            "name": "Pierce",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                1
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 63,
            "name": "Peco Peco Riding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ]
            ]
          },
          {
            "id": 64,
            "name": "Cavalier Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ]
            ]
          },
          {
            "id": 58,
            "name": "Spear Stab",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                56,
                5
              ]
            ]
          },
          {
            "id": 57,
            "name": "Brandish Spear",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ],
              [
                58,
                3
              ]
            ]
          },
          {
            "id": 5,
            "name": "Bash",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 7,
            "name": "Magnum Break",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ]
            ]
          },
          {
            "id": 2,
            "name": "Sword Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3,
            "name": "Two-Handed Sword Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2,
                1
              ]
            ]
          },
          {
            "id": 355,
            "name": "Aura Blade",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                5,
                5
              ],
              [
                7,
                5
              ],
              [
                3,
                5
              ]
            ]
          },
          {
            "id": 4,
            "name": "Increase HP Recovery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 357,
            "name": "Concentration",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                4,
                5
              ],
              [
                55,
                5
              ],
              [
                63,
                1
              ]
            ]
          },
          {
            "id": 60,
            "name": "Twohand Quicken",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                1
              ]
            ]
          },
          {
            "id": 356,
            "name": "Parrying",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3,
                10
              ],
              [
                6,
                5
              ],
              [
                60,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Swordman",
      "Knight"
    ],
    "serverName": "Lord_Knight",
    "alternateNames": []
  },
  {
    "name": "Paladin",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Holy Cross",
        "stats": "STR and DEX for physical damage, then VIT. Add INT if SP is the bottleneck.",
        "skills": [
          {
            "name": "Holy Cross 10"
          },
          {
            "name": "Spear Quicken for a two-handed spear"
          },
          {
            "name": "Faith for holy resistance"
          },
          {
            "name": "Defending Aura and Devotion for support"
          },
          {
            "name": "Shield Chain for shield offense"
          },
          {
            "name": "Martyr's Reckoning for the HP route"
          }
        ],
        "note": "A shield and a two-handed spear are different loadouts. Shield Chain and Martyr's Reckoning are different builds.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Crusader"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 248,
            "name": "Faith",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 253,
            "name": "Holy Cross",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                7
              ]
            ]
          },
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 258,
            "name": "Spear Quicken",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                10
              ]
            ]
          },
          {
            "id": 249,
            "name": "Guard",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 250,
            "name": "Smite",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                249,
                5
              ]
            ]
          },
          {
            "id": 251,
            "name": "Shield Boomerang",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                250,
                3
              ]
            ]
          },
          {
            "id": 257,
            "name": "Defending Aura",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                1
              ]
            ]
          },
          {
            "id": 480,
            "name": "Shield Chain",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                5
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 252,
            "name": "Shield Reflect",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                3
              ]
            ]
          },
          {
            "id": 254,
            "name": "Grand Cross",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                253,
                6
              ],
              [
                248,
                10
              ]
            ]
          },
          {
            "id": 255,
            "name": "Sacrifice",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                252,
                5
              ],
              [
                254,
                4
              ]
            ]
          },
          {
            "id": 368,
            "name": "Martyr's Reckoning",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ],
              [
                248,
                5
              ],
              [
                255,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Grand Cross",
        "stats": "INT first, then VIT and STR. Reserve DEX for your casting needs.",
        "skills": [
          {
            "name": "Faith 10"
          },
          {
            "name": "Grand Cross 10"
          },
          {
            "name": "Heal if following its branch"
          },
          {
            "name": "Defending Aura and Devotion for support"
          },
          {
            "name": "Shield Chain for shield offense"
          },
          {
            "name": "Martyr's Reckoning for the HP route"
          }
        ],
        "note": "Grand Cross hurts the caster. Bring HP recovery and learn the cast timing. Shield Chain and Martyr's Reckoning are different builds.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Crusader"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 248,
            "name": "Faith",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 253,
            "name": "Holy Cross",
            "target": 6,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                7
              ]
            ]
          },
          {
            "id": 254,
            "name": "Grand Cross",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                253,
                6
              ],
              [
                248,
                10
              ]
            ]
          },
          {
            "id": 35,
            "name": "Cure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                5
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                35,
                1
              ]
            ]
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                5
              ],
              [
                248,
                10
              ]
            ]
          },
          {
            "id": 249,
            "name": "Guard",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 250,
            "name": "Smite",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                249,
                5
              ]
            ]
          },
          {
            "id": 251,
            "name": "Shield Boomerang",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                250,
                3
              ]
            ]
          },
          {
            "id": 257,
            "name": "Defending Aura",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                1
              ]
            ]
          },
          {
            "id": 480,
            "name": "Shield Chain",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                5
              ]
            ]
          },
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 252,
            "name": "Shield Reflect",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                3
              ]
            ]
          },
          {
            "id": 255,
            "name": "Sacrifice",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                252,
                5
              ],
              [
                254,
                4
              ]
            ]
          },
          {
            "id": 368,
            "name": "Martyr's Reckoning",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ],
              [
                248,
                5
              ],
              [
                255,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "INT",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "STR",
            35
          ],
          [
            "DEX",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "INT",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "STR",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Swordman",
      "Crusader"
    ],
    "serverName": "Paladin",
    "alternateNames": []
  },
  {
    "name": "High Wizard",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Area magic",
        "stats": "INT and DEX first. Add VIT if survival is more useful than squeezing out damage.",
        "skills": [
          {
            "name": "Storm Gust"
          },
          {
            "name": "Jupitel Thunder 10"
          },
          {
            "name": "Quagmire"
          },
          {
            "name": "one additional element"
          },
          {
            "name": "Amplify Magic Power"
          },
          {
            "name": "Gravitational Field for its niche"
          },
          {
            "name": "Magic Crasher if needed"
          }
        ],
        "note": "Storm Gust at a low level is useful for fast crowd control. Keep Mage Fire Wall for solo kiting. Amplify Magic Power belongs in the damage rotation before the spell you want to boost.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Wizard"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 15,
            "name": "Frost Diver",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                14,
                5
              ]
            ]
          },
          {
            "id": 11,
            "name": "Napalm Beat",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 20,
            "name": "Lightning Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 84,
            "name": "Jupitel Thunder",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                11,
                1
              ],
              [
                20,
                1
              ]
            ]
          },
          {
            "id": 89,
            "name": "Storm Gust",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                15,
                1
              ],
              [
                84,
                3
              ]
            ]
          },
          {
            "id": 16,
            "name": "Stone Curse",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 90,
            "name": "Earth Spike",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                16,
                1
              ]
            ]
          },
          {
            "id": 91,
            "name": "Heaven's Drive",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                90,
                3
              ]
            ]
          },
          {
            "id": 92,
            "name": "Quagmire",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                91,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Mage",
      "Wizard"
    ],
    "serverName": "High_Wizard",
    "alternateNames": []
  },
  {
    "name": "Professor",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Bolt or field support",
        "stats": "INT and DEX for casting. Choose AGI for auto-spell or extra VIT for party support.",
        "skills": [
          {
            "name": "Free Cast"
          },
          {
            "name": "Auto Spell for solo bolts, or Land Protector and Dispel for support"
          },
          {
            "name": "Soul Exhale and Health Conversion for SP support"
          },
          {
            "name": "Double Casting for bolts"
          },
          {
            "name": "Fiber Lock for control"
          }
        ],
        "note": "Pick the Auto Spell or field branch before spending heavily in both. Soul Exhale exchanges SP rather than refilling both players.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Sage"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 274,
            "name": "Study",
            "target": 9,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 275,
            "name": "Cast Cancel",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                274,
                2
              ]
            ]
          },
          {
            "id": 278,
            "name": "Free Cast",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                275,
                1
              ]
            ]
          },
          {
            "id": 276,
            "name": "Magic Rod",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                274,
                4
              ]
            ]
          },
          {
            "id": 277,
            "name": "Spell Breaker",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                276,
                1
              ]
            ]
          },
          {
            "id": 374,
            "name": "Soul Exhale",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                276,
                3
              ],
              [
                277,
                2
              ]
            ]
          },
          {
            "id": 279,
            "name": "Hindsight",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                278,
                4
              ]
            ]
          },
          {
            "id": 482,
            "name": "Double Casting",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                279,
                1
              ]
            ]
          },
          {
            "id": 284,
            "name": "Dragonology",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                274,
                9
              ]
            ]
          },
          {
            "id": 405,
            "name": "Fiber Lock",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                284,
                4
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Mage",
      "Sage"
    ],
    "serverName": "Professor",
    "alternateNames": [
      "Scholar"
    ]
  },
  {
    "name": "Sniper",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Bow damage",
        "stats": "DEX first, then AGI. Add INT for SP and some VIT if needed.",
        "skills": [
          {
            "name": "Double Strafe 10"
          },
          {
            "name": "Improve Concentration 10"
          },
          {
            "name": "Ankle Snare"
          },
          {
            "name": "Beast Bane"
          },
          {
            "name": "True Sight"
          },
          {
            "name": "Wind Walk"
          },
          {
            "name": "Focused Arrow Strike for bow groups"
          },
          {
            "name": "Falcon Assault for the falcon route"
          }
        ],
        "note": "Use the right elemental arrows and save traps for tougher enemies. Choose the attack branch that matches your Hunter build.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 126,
            "name": "Beast Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 382,
            "name": "Focused Arrow Strike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                10
              ],
              [
                46,
                5
              ]
            ]
          },
          {
            "id": 127,
            "name": "Falconry Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                126,
                1
              ]
            ]
          },
          {
            "id": 129,
            "name": "Blitz Beat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                127,
                1
              ]
            ]
          },
          {
            "id": 128,
            "name": "Steel Crow",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                129,
                5
              ]
            ]
          },
          {
            "id": 381,
            "name": "Falcon Assault",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                128,
                3
              ],
              [
                44,
                5
              ],
              [
                129,
                5
              ],
              [
                127,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Falcon",
        "stats": "AGI and DEX are the base. Add LUK for auto-Blitz and INT for falcon damage.",
        "skills": [
          {
            "name": "Falconry Mastery"
          },
          {
            "name": "Blitz Beat 5"
          },
          {
            "name": "Steel Crow 10"
          },
          {
            "name": "Ankle Snare"
          },
          {
            "name": "True Sight"
          },
          {
            "name": "Wind Walk"
          },
          {
            "name": "Focused Arrow Strike for bow groups"
          },
          {
            "name": "Falcon Assault for the falcon route"
          }
        ],
        "note": "Bring a falcon. LUK matters for the automatic trigger. Choose the attack branch that matches your Hunter build.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 126,
            "name": "Beast Bane",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 127,
            "name": "Falconry Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                126,
                1
              ]
            ]
          },
          {
            "id": 129,
            "name": "Blitz Beat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                127,
                1
              ]
            ]
          },
          {
            "id": 128,
            "name": "Steel Crow",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                129,
                5
              ]
            ]
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 382,
            "name": "Focused Arrow Strike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                10
              ],
              [
                46,
                5
              ]
            ]
          },
          {
            "id": 381,
            "name": "Falcon Assault",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                128,
                3
              ],
              [
                44,
                5
              ],
              [
                129,
                5
              ],
              [
                127,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "AGI",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "AGI",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "LUK",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "AGI",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "AGI",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "LUK",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Trapper",
        "stats": "DEX and INT first, then VIT for taking hits while setting traps.",
        "skills": [
          {
            "name": "Land Mine"
          },
          {
            "name": "Blast Mine"
          },
          {
            "name": "Claymore Trap"
          },
          {
            "name": "Ankle Snare"
          },
          {
            "name": "Remove Trap"
          },
          {
            "name": "True Sight"
          },
          {
            "name": "Wind Walk"
          },
          {
            "name": "Focused Arrow Strike for bow groups"
          },
          {
            "name": "Falcon Assault for the falcon route"
          }
        ],
        "note": "Carry Trap items and choose damage elements to match your targets. Choose the attack branch that matches your Hunter build.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Hunter"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 116,
            "name": "Land Mine",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 120,
            "name": "Flasher",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 119,
            "name": "Sandman",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                120,
                1
              ]
            ]
          },
          {
            "id": 121,
            "name": "Freezing Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                120,
                1
              ]
            ]
          },
          {
            "id": 122,
            "name": "Blast Mine",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                116,
                1
              ],
              [
                119,
                1
              ],
              [
                121,
                1
              ]
            ]
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 118,
            "name": "Shockwave Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                117,
                1
              ]
            ]
          },
          {
            "id": 123,
            "name": "Claymore Trap",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                118,
                1
              ],
              [
                122,
                1
              ]
            ]
          },
          {
            "id": 124,
            "name": "Remove Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                116,
                1
              ]
            ]
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 382,
            "name": "Focused Arrow Strike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                10
              ],
              [
                46,
                5
              ]
            ]
          },
          {
            "id": 126,
            "name": "Beast Bane",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 127,
            "name": "Falconry Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                126,
                1
              ]
            ]
          },
          {
            "id": 129,
            "name": "Blitz Beat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                127,
                1
              ]
            ]
          },
          {
            "id": 128,
            "name": "Steel Crow",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                129,
                5
              ]
            ]
          },
          {
            "id": 381,
            "name": "Falcon Assault",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                128,
                3
              ],
              [
                44,
                5
              ],
              [
                129,
                5
              ],
              [
                127,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Archer",
      "Hunter"
    ],
    "serverName": "Sniper",
    "alternateNames": []
  },
  {
    "name": "Clown",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Party songs",
        "stats": "DEX and INT first, then VIT or AGI.",
        "skills": [
          {
            "name": "Musical Lesson"
          },
          {
            "name": "Poem of Bragi"
          },
          {
            "name": "Music Strike"
          },
          {
            "name": "Encore"
          },
          {
            "name": "Marionette Control"
          },
          {
            "name": "Arrow Vulcan for offense"
          },
          {
            "name": "Tarot Card of Fate for utility"
          }
        ],
        "note": "Bragi is the priority for a caster party. Keep Double Strafe for solo bow leveling. Keep Poem of Bragi for party support.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Bard"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 315,
            "name": "Music Lessons",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 304,
            "name": "Amp",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 317,
            "name": "Unchained Serenade",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                315,
                1
              ],
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 321,
            "name": "Poem of Bragi",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                317,
                3
              ]
            ]
          },
          {
            "id": 305,
            "name": "Encore",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 396,
            "name": "Marionette Control",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                5
              ],
              [
                315,
                5
              ]
            ]
          },
          {
            "id": 489,
            "name": "Tarot Card of Fate",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                10
              ],
              [
                317,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Archer",
      "Bard"
    ],
    "serverName": "Clown",
    "alternateNames": []
  },
  {
    "name": "Gypsy",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Party dances",
        "stats": "DEX and INT first, then VIT or AGI.",
        "skills": [
          {
            "name": "Dance Lesson"
          },
          {
            "name": "Service for You"
          },
          {
            "name": "Throw Arrow"
          },
          {
            "name": "Encore"
          },
          {
            "name": "Marionette Control"
          },
          {
            "name": "Arrow Vulcan for offense"
          },
          {
            "name": "Tarot Card of Fate for utility"
          }
        ],
        "note": "Service for You is a party SP tool. Keep Double Strafe for solo bow leveling. Keep Service for You for party support.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Dancer"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 323,
            "name": "Dance Lessons",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 304,
            "name": "Amp",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 325,
            "name": "Hip Shaker",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                323,
                1
              ],
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 330,
            "name": "Service for You",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                325,
                3
              ]
            ]
          },
          {
            "id": 324,
            "name": "Throw Arrow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                323,
                3
              ]
            ]
          },
          {
            "id": 305,
            "name": "Encore",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                304,
                1
              ]
            ]
          },
          {
            "id": 43,
            "name": "Owl's Eye",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                43,
                3
              ]
            ]
          },
          {
            "id": 45,
            "name": "Improve Concentration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                1
              ]
            ]
          },
          {
            "id": 396,
            "name": "Marionette Control",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                5
              ],
              [
                323,
                5
              ]
            ]
          },
          {
            "id": 489,
            "name": "Tarot Card of Fate",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                45,
                10
              ],
              [
                325,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Archer",
      "Dancer"
    ],
    "serverName": "Gypsy",
    "alternateNames": []
  },
  {
    "name": "High Priest",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Full support",
        "stats": "INT for healing and SP, then DEX for casting and VIT for survival.",
        "skills": [
          {
            "name": "Magnificat"
          },
          {
            "name": "Resurrection"
          },
          {
            "name": "Kyrie Eleison"
          },
          {
            "name": "Aspersio"
          },
          {
            "name": "Heal and Blessing from Acolyte"
          },
          {
            "name": "Assumptio"
          },
          {
            "name": "Meditatio"
          },
          {
            "name": "Basilica if you need that branch"
          }
        ],
        "note": "Choose Safety Wall or Sanctuary if your group needs that branch. Choose defensive buffs based on the content. Assumptio and Kyrie are alternatives.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Priest"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 74,
            "name": "Magnificat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 72,
            "name": "Status Recovery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 9,
            "name": "Increase SP Recovery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 54,
            "name": "Resurrection",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                72,
                1
              ],
              [
                9,
                4
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 33,
            "name": "Angelus",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 73,
            "name": "Kyrie Eleison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                2
              ]
            ]
          },
          {
            "id": 31,
            "name": "Aqua Benedicta",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 66,
            "name": "Impositio Manus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 68,
            "name": "Aspersio",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                31,
                1
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 361,
            "name": "Assumptio",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                1
              ],
              [
                9,
                3
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 76,
            "name": "Lex Divina",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 363,
            "name": "Meditatio",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                68,
                3
              ],
              [
                9,
                5
              ],
              [
                76,
                5
              ]
            ]
          },
          {
            "id": 75,
            "name": "Gloria",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                73,
                4
              ],
              [
                74,
                3
              ]
            ]
          },
          {
            "id": 362,
            "name": "Basilica",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                75,
                2
              ],
              [
                9,
                1
              ],
              [
                73,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Undead leveling",
        "stats": "INT first, then DEX and VIT. LUK is useful if you focus on Turn Undead.",
        "skills": [
          {
            "name": "Turn Undead or Magnus Exorcismus"
          },
          {
            "name": "Magnificat"
          },
          {
            "name": "Resurrection"
          },
          {
            "name": "Assumptio"
          },
          {
            "name": "Meditatio"
          },
          {
            "name": "Basilica if you need that branch"
          }
        ],
        "note": "Choose the undead leveling branch that matches your skill points and targets. Choose defensive buffs based on the content. Assumptio and Kyrie are alternatives.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Priest"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 72,
            "name": "Status Recovery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 9,
            "name": "Increase SP Recovery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 54,
            "name": "Resurrection",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                72,
                1
              ],
              [
                9,
                4
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 76,
            "name": "Lex Divina",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 77,
            "name": "Turn Undead",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                54,
                1
              ],
              [
                76,
                3
              ]
            ]
          },
          {
            "id": 74,
            "name": "Magnificat",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 33,
            "name": "Angelus",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 66,
            "name": "Impositio Manus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 361,
            "name": "Assumptio",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                1
              ],
              [
                9,
                3
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 31,
            "name": "Aqua Benedicta",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 68,
            "name": "Aspersio",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                31,
                1
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 363,
            "name": "Meditatio",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                68,
                3
              ],
              [
                9,
                5
              ],
              [
                76,
                5
              ]
            ]
          },
          {
            "id": 73,
            "name": "Kyrie Eleison",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                2
              ]
            ]
          },
          {
            "id": 75,
            "name": "Gloria",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                73,
                4
              ],
              [
                74,
                3
              ]
            ]
          },
          {
            "id": 362,
            "name": "Basilica",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                75,
                2
              ],
              [
                9,
                1
              ],
              [
                73,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "LUK",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "LUK",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Acolyte",
      "Priest"
    ],
    "serverName": "High_Priest",
    "alternateNames": []
  },
  {
    "name": "Champion",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Combo fighter",
        "stats": "STR and AGI first, enough DEX for hits, then VIT or INT.",
        "skills": [
          {
            "name": "Iron Hand"
          },
          {
            "name": "Triple Attack"
          },
          {
            "name": "Chain Combo"
          },
          {
            "name": "Combo Finish"
          },
          {
            "name": "Call Spirits"
          },
          {
            "name": "Zen"
          },
          {
            "name": "Snap"
          },
          {
            "name": "Tiger Fist and Chain Crush Combo for combos"
          },
          {
            "name": "keep Guillotine Fist for burst"
          }
        ],
        "note": "Build the combo chain in order. Keep a way to restore SP. Zen makes spirit generation much easier.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Monk"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 259,
            "name": "Iron Fists",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          {
            "id": 261,
            "name": "Summon Spirit Sphere",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                2
              ]
            ]
          },
          {
            "id": 265,
            "name": "Dodge",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 263,
            "name": "Raging Trifecta Blow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 272,
            "name": "Raging Quadruple Blow",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                263,
                5
              ]
            ]
          },
          {
            "id": 273,
            "name": "Combo Finish",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                272,
                3
              ]
            ]
          },
          {
            "id": 262,
            "name": "Absorb Spirit Sphere",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 270,
            "name": "Fury",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                262,
                1
              ]
            ]
          },
          {
            "id": 401,
            "name": "Zen",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ],
              [
                262,
                1
              ],
              [
                270,
                5
              ]
            ]
          },
          {
            "id": 266,
            "name": "Occult Impaction",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 267,
            "name": "Throw Spirit Sphere",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                266,
                3
              ]
            ]
          },
          {
            "id": 271,
            "name": "Guillotine Fist",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                270,
                3
              ],
              [
                267,
                3
              ]
            ]
          },
          {
            "id": 269,
            "name": "Root",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 260,
            "name": "Spiritual Cadence",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                269,
                2
              ]
            ]
          },
          {
            "id": 268,
            "name": "Mental Strength",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                273,
                3
              ]
            ]
          },
          {
            "id": 264,
            "name": "Snap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                271,
                3
              ],
              [
                260,
                2
              ],
              [
                268,
                3
              ]
            ]
          },
          {
            "id": 371,
            "name": "Glacier Fist",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                263,
                5
              ],
              [
                261,
                5
              ],
              [
                273,
                3
              ]
            ]
          },
          {
            "id": 372,
            "name": "Chain Crush Combo",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ],
              [
                371,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      },
      {
        "title": "Asura burst",
        "stats": "STR and INT first, enough DEX to cast, then VIT.",
        "skills": [
          {
            "name": "Call Spirits 5"
          },
          {
            "name": "Fury"
          },
          {
            "name": "Guillotine Fist"
          },
          {
            "name": "Occult Impaction"
          },
          {
            "name": "Zen"
          },
          {
            "name": "Snap"
          },
          {
            "name": "Tiger Fist and Chain Crush Combo for combos"
          },
          {
            "name": "keep Guillotine Fist for burst"
          }
        ],
        "note": "Guillotine Fist consumes SP. Build for a strong burst you can recover from. Zen makes spirit generation much easier.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Monk"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 259,
            "name": "Iron Fists",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          {
            "id": 261,
            "name": "Summon Spirit Sphere",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                2
              ]
            ]
          },
          {
            "id": 262,
            "name": "Absorb Spirit Sphere",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 270,
            "name": "Fury",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                262,
                1
              ]
            ]
          },
          {
            "id": 266,
            "name": "Occult Impaction",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 267,
            "name": "Throw Spirit Sphere",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                266,
                3
              ]
            ]
          },
          {
            "id": 271,
            "name": "Guillotine Fist",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                270,
                3
              ],
              [
                267,
                3
              ]
            ]
          },
          {
            "id": 401,
            "name": "Zen",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ],
              [
                262,
                1
              ],
              [
                270,
                5
              ]
            ]
          },
          {
            "id": 265,
            "name": "Dodge",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 269,
            "name": "Root",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 260,
            "name": "Spiritual Cadence",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                269,
                2
              ]
            ]
          },
          {
            "id": 263,
            "name": "Raging Trifecta Blow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 272,
            "name": "Raging Quadruple Blow",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                263,
                5
              ]
            ]
          },
          {
            "id": 273,
            "name": "Combo Finish",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                272,
                3
              ]
            ]
          },
          {
            "id": 268,
            "name": "Mental Strength",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                273,
                3
              ]
            ]
          },
          {
            "id": 264,
            "name": "Snap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                271,
                3
              ],
              [
                260,
                2
              ],
              [
                268,
                3
              ]
            ]
          },
          {
            "id": 371,
            "name": "Glacier Fist",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                263,
                5
              ],
              [
                261,
                5
              ],
              [
                273,
                3
              ]
            ]
          },
          {
            "id": 372,
            "name": "Chain Crush Combo",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ],
              [
                371,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Acolyte",
      "Monk"
    ],
    "serverName": "Champion",
    "alternateNames": []
  },
  {
    "name": "Whitesmith",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Battle smith",
        "stats": "STR and DEX first, then AGI for attacks or VIT for packs.",
        "skills": [
          {
            "name": "Weapon Research 10"
          },
          {
            "name": "Adrenaline Rush"
          },
          {
            "name": "Weapon Perfection"
          },
          {
            "name": "Power-Thrust"
          },
          {
            "name": "Maximize Power"
          },
          {
            "name": "Cart Boost"
          },
          {
            "name": "Cart Termination"
          },
          {
            "name": "Maximum Power-Thrust"
          }
        ],
        "note": "Choose a weapon that benefits from your attack-speed buff. Cart Termination uses zeny and benefits from a loaded cart.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Blacksmith"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 110,
            "name": "Hammer Fall",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 111,
            "name": "Adrenaline Rush",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                110,
                2
              ]
            ]
          },
          {
            "id": 105,
            "name": "Hilt Binding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 107,
            "name": "Weaponry Research",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                105,
                1
              ]
            ]
          },
          {
            "id": 112,
            "name": "Weapon Perfection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                107,
                2
              ],
              [
                111,
                2
              ]
            ]
          },
          {
            "id": 113,
            "name": "Power-Thrust",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                111,
                3
              ]
            ]
          },
          {
            "id": 114,
            "name": "Maximize Power",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                112,
                3
              ],
              [
                113,
                2
              ]
            ]
          },
          {
            "id": 36,
            "name": "Enlarge Weight Limit",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 39,
            "name": "Pushcart",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                36,
                5
              ]
            ]
          },
          {
            "id": 387,
            "name": "Cart Boost",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                39,
                5
              ],
              [
                153,
                1
              ],
              [
                154,
                1
              ],
              [
                105,
                1
              ]
            ]
          },
          {
            "id": 42,
            "name": "Mammonite",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 485,
            "name": "Cart Termination",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                42,
                10
              ],
              [
                110,
                5
              ],
              [
                387,
                1
              ]
            ]
          },
          {
            "id": 486,
            "name": "Maximum Power Thrust",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                113,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Merchant",
      "Blacksmith"
    ],
    "serverName": "Whitesmith",
    "alternateNames": [
      "Mastersmith",
      "White Smith"
    ]
  },
  {
    "name": "Creator",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Acid Demonstration",
        "stats": "INT first for Acid Demonstration, then DEX for casting and VIT for safety.",
        "skills": [
          {
            "name": "Acid Demonstration"
          },
          {
            "name": "Full Chemical Protection"
          },
          {
            "name": "Potion Pitcher or Aid Condensed Potion for support"
          }
        ],
        "note": "Bring Acid Bottles and Bottle Grenades. Enemy VIT affects the damage.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Alchemist"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 227,
            "name": "Learning Potion",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 228,
            "name": "Prepare Potion",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                227,
                5
              ]
            ]
          },
          {
            "id": 229,
            "name": "Bomb",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                228,
                4
              ]
            ]
          },
          {
            "id": 230,
            "name": "Acid Terror",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                228,
                5
              ]
            ]
          },
          {
            "id": 490,
            "name": "Acid Demonstration",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                229,
                5
              ],
              [
                230,
                5
              ]
            ]
          },
          {
            "id": 231,
            "name": "Potion Pitcher",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                228,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Merchant",
      "Alchemist"
    ],
    "serverName": "Creator",
    "alternateNames": [
      "Biochemist"
    ]
  },
  {
    "name": "Assassin Cross",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Katar",
        "stats": "STR and AGI first, DEX for accuracy, then LUK if building for crit.",
        "skills": [
          {
            "name": "Katar Mastery"
          },
          {
            "name": "Sonic Blow 10"
          },
          {
            "name": "Grimtooth"
          },
          {
            "name": "Enchant Poison"
          },
          {
            "name": "Enchant Deadly Poison"
          },
          {
            "name": "Advanced Katar Mastery if using katar"
          },
          {
            "name": "Soul Destroyer for a ranged hybrid"
          }
        ],
        "note": "Sonic Blow needs a katar. Separate crit auto-attacks from skill damage when choosing gear. Soul Destroyer and a katar crit route use different stats and equipment.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Assassin"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 134,
            "name": "Katar Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 136,
            "name": "Sonic Blow",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                134,
                4
              ]
            ]
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 135,
            "name": "Cloaking",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                2
              ]
            ]
          },
          {
            "id": 137,
            "name": "Grimtooth",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                135,
                2
              ],
              [
                136,
                5
              ]
            ]
          },
          {
            "id": 52,
            "name": "Envenom",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 138,
            "name": "Enchant Poison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                1
              ]
            ]
          },
          {
            "id": 53,
            "name": "Detoxify",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                3
              ]
            ]
          },
          {
            "id": 407,
            "name": "Create Deadly Poison",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                10
              ],
              [
                53,
                1
              ],
              [
                138,
                5
              ]
            ]
          },
          {
            "id": 378,
            "name": "Enchant Deadly Poison",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                407,
                1
              ]
            ]
          },
          {
            "id": 48,
            "name": "Double Attack",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 376,
            "name": "Advanced Katar Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                48,
                5
              ],
              [
                134,
                7
              ]
            ]
          },
          {
            "id": 379,
            "name": "Soul Destroyer",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                48,
                5
              ],
              [
                135,
                3
              ],
              [
                138,
                6
              ],
              [
                52,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "LUK",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "LUK",
            75
          ]
        ]
      },
      {
        "title": "Dual daggers",
        "stats": "STR and AGI first, then DEX and some VIT.",
        "skills": [
          {
            "name": "Right Hand Mastery"
          },
          {
            "name": "Left Hand Mastery"
          },
          {
            "name": "Enchant Poison"
          },
          {
            "name": "Double Attack from Thief"
          },
          {
            "name": "Enchant Deadly Poison"
          },
          {
            "name": "Advanced Katar Mastery if using katar"
          },
          {
            "name": "Soul Destroyer for a ranged hybrid"
          }
        ],
        "note": "Use the dagger setup for single-target damage. Soul Destroyer and a katar crit route use different stats and equipment.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Assassin"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 132,
            "name": "Right Hand Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 133,
            "name": "Left Hand Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                132,
                2
              ]
            ]
          },
          {
            "id": 52,
            "name": "Envenom",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 138,
            "name": "Enchant Poison",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                1
              ]
            ]
          },
          {
            "id": 48,
            "name": "Double Attack",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 53,
            "name": "Detoxify",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                3
              ]
            ]
          },
          {
            "id": 407,
            "name": "Create Deadly Poison",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                52,
                10
              ],
              [
                53,
                1
              ],
              [
                138,
                5
              ]
            ]
          },
          {
            "id": 378,
            "name": "Enchant Deadly Poison",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                407,
                1
              ]
            ]
          },
          {
            "id": 134,
            "name": "Katar Mastery",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 376,
            "name": "Advanced Katar Mastery",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                48,
                5
              ],
              [
                134,
                7
              ]
            ]
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 135,
            "name": "Cloaking",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                2
              ]
            ]
          },
          {
            "id": 379,
            "name": "Soul Destroyer",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                48,
                5
              ],
              [
                135,
                3
              ],
              [
                138,
                6
              ],
              [
                52,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Thief",
      "Assassin"
    ],
    "serverName": "Assassin_Cross",
    "alternateNames": []
  },
  {
    "name": "Stalker",
    "category": "Transcendent",
    "builds": [
      {
        "title": "Dagger farming",
        "stats": "STR and AGI first, add DEX for hits and VIT as needed.",
        "skills": [
          {
            "name": "Snatcher"
          },
          {
            "name": "Steal Coin for utility"
          },
          {
            "name": "Sword Mastery"
          },
          {
            "name": "Plagiarism if you want a copied skill"
          },
          {
            "name": "Preserve"
          },
          {
            "name": "Chase Walk"
          },
          {
            "name": "Full Strip for the strip route"
          }
        ],
        "note": "Keep Steal from Thief. Use bow skills only on a bow build. Preserve protects your copied skill; keep the stats that fit your copy.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Rogue"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 50,
            "name": "Steal",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 210,
            "name": "Snatcher",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                1
              ]
            ]
          },
          {
            "id": 2,
            "name": "Sword Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 211,
            "name": "Mug",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                210,
                4
              ]
            ]
          },
          {
            "id": 212,
            "name": "Back Stab",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                4
              ]
            ]
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 213,
            "name": "Stalk",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                1
              ]
            ]
          },
          {
            "id": 214,
            "name": "Sightless Mind",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                2
              ],
              [
                213,
                2
              ]
            ]
          },
          {
            "id": 219,
            "name": "Plagiarism",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                4
              ],
              [
                214,
                5
              ]
            ]
          },
          {
            "id": 225,
            "name": "Intimidate",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                219,
                5
              ]
            ]
          },
          {
            "id": 475,
            "name": "Preserve",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                225,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Bow and copied skills",
        "stats": "DEX first, AGI for bow speed, and INT if your copied skill uses it.",
        "skills": [
          {
            "name": "Vulture's Eye"
          },
          {
            "name": "Double Strafe"
          },
          {
            "name": "Plagiarism"
          },
          {
            "name": "Back Stab if your weapon supports your plan"
          },
          {
            "name": "Preserve"
          },
          {
            "name": "Chase Walk"
          },
          {
            "name": "Full Strip for the strip route"
          }
        ],
        "note": "Pick the copied skill before committing stats. Preserve protects your copied skill; keep the stats that fit your copy.",
        "sources": [
          [
            "iRO Wiki Classic",
            "https://irowiki.org/classic/Rogue"
          ],
          [
            "Adventurer Guide",
            "https://github.com/rhewid/adventurer-guide"
          ]
        ],
        "plan": [
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                10
              ]
            ]
          },
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 210,
            "name": "Snatcher",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                1
              ]
            ]
          },
          {
            "id": 211,
            "name": "Mug",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                210,
                4
              ]
            ]
          },
          {
            "id": 212,
            "name": "Back Stab",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                4
              ]
            ]
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 213,
            "name": "Stalk",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                1
              ]
            ]
          },
          {
            "id": 214,
            "name": "Sightless Mind",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                2
              ],
              [
                213,
                2
              ]
            ]
          },
          {
            "id": 219,
            "name": "Plagiarism",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                4
              ],
              [
                214,
                5
              ]
            ]
          },
          {
            "id": 225,
            "name": "Intimidate",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                219,
                5
              ]
            ]
          },
          {
            "id": 475,
            "name": "Preserve",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                225,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Thief",
      "Rogue"
    ],
    "serverName": "Stalker",
    "alternateNames": []
  },
  {
    "name": "Rune Knight",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Spear burst",
        "stats": "STR first, then DEX and VIT.",
        "skills": [
          {
            "name": "Hundred Spear",
            "cap": 10,
            "id": "RK_HUNDREDSPEAR"
          },
          {
            "name": "Rune Mastery",
            "cap": 10,
            "id": "RK_RUNEMASTERY"
          },
          {
            "name": "Phantom Thrust",
            "cap": 5,
            "id": "RK_PHANTOMTHRUST"
          }
        ],
        "note": "Use a spear. Keep your Lord Knight spear skills for single targets and learn the rune effects you will use.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Rune_Knight"
          ]
        ],
        "plan": [
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 63,
            "name": "Peco Peco Riding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ]
            ]
          },
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 56,
            "name": "Pierce",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                1
              ]
            ]
          },
          {
            "id": 58,
            "name": "Spear Stab",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                56,
                5
              ]
            ]
          },
          {
            "id": 57,
            "name": "Brandish Spear",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ],
              [
                58,
                3
              ]
            ]
          },
          {
            "id": 2020,
            "name": "Phantom Thrust",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                57,
                2
              ]
            ]
          },
          {
            "id": 2004,
            "name": "Hundred Spear",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2020,
                3
              ]
            ]
          },
          {
            "id": 2010,
            "name": "Rune Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Dragon Breath",
        "stats": "VIT and INT for HP/SP, DEX for casting up to the local breakpoint.",
        "skills": [
          {
            "name": "Dragon Training",
            "cap": 5,
            "id": "RK_DRAGONTRAINING"
          },
          {
            "name": "Dragon Breath",
            "cap": 10,
            "id": "RK_DRAGONBREATH"
          },
          {
            "name": "Dragon Breath - Water",
            "cap": 10,
            "id": "RK_DRAGONBREATH_WATER"
          }
        ],
        "note": "Train Dragon Training and obtain a dragon. Choose Fire or Water for the target.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Rune_Knight"
          ]
        ],
        "plan": [
          {
            "id": 6,
            "name": "Provoke",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 8,
            "name": "Endure",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                6,
                5
              ]
            ]
          },
          {
            "id": 63,
            "name": "Peco Peco Riding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                8,
                1
              ]
            ]
          },
          {
            "id": 64,
            "name": "Cavalier Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                63,
                1
              ]
            ]
          },
          {
            "id": 2007,
            "name": "Dragon Training",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                64,
                1
              ]
            ]
          },
          {
            "id": 2008,
            "name": "Dragon Breath",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2007,
                2
              ]
            ]
          },
          {
            "id": 5004,
            "name": "Dragon Breath - Water",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2007,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "VIT",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Lord Knight"
    ],
    "serverName": "Rune_Knight_T",
    "alternateNames": []
  },
  {
    "name": "Royal Guard",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Spear and shield",
        "stats": "STR and DEX for physical damage, then VIT.",
        "skills": [
          {
            "name": "Banishing Point",
            "cap": 10,
            "id": "LG_BANISHINGPOINT"
          },
          {
            "name": "Over Brand",
            "cap": 5,
            "id": "LG_OVERBRAND"
          },
          {
            "name": "Shield Spell",
            "cap": 3,
            "id": "LG_SHIELDSPELL"
          }
        ],
        "note": "Use a spear for your main attacks and choose a shield for defense.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Royal_Guard"
          ]
        ],
        "plan": [
          {
            "id": 55,
            "name": "Spear Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2308,
            "name": "Banishing Point",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                1
              ]
            ]
          },
          {
            "id": 2312,
            "name": "Pinpoint Attack",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2308,
                5
              ]
            ]
          },
          {
            "id": 2320,
            "name": "Moon Slasher",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                55,
                1
              ]
            ]
          },
          {
            "id": 2317,
            "name": "Over Brand",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2312,
                1
              ],
              [
                2320,
                3
              ]
            ]
          },
          {
            "id": 249,
            "name": "Guard",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 250,
            "name": "Smite",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                249,
                5
              ]
            ]
          },
          {
            "id": 2310,
            "name": "Shield Press",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                250,
                3
              ]
            ]
          },
          {
            "id": 251,
            "name": "Shield Boomerang",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                250,
                3
              ]
            ]
          },
          {
            "id": 252,
            "name": "Shield Reflect",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                3
              ]
            ]
          },
          {
            "id": 2311,
            "name": "Reflect Damage Reduction",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                252,
                5
              ]
            ]
          },
          {
            "id": 2323,
            "name": "Earth Drive",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2311,
                3
              ]
            ]
          },
          {
            "id": 2315,
            "name": "Shield Spell",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2310,
                3
              ],
              [
                2323,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Shield tank",
        "stats": "VIT first, then STR and DEX for a useful attack.",
        "skills": [
          {
            "name": "Prestige",
            "cap": 5,
            "id": "LG_PRESTIGE"
          },
          {
            "name": "Force of Vanguard",
            "cap": 5,
            "id": "LG_FORCEOFVANGUARD"
          },
          {
            "name": "King's Grace",
            "cap": 5,
            "id": "LG_KINGS_GRACE"
          }
        ],
        "note": "Keep Devotion and your defensive Paladin skills for party protection.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Royal_Guard"
          ]
        ],
        "plan": [
          {
            "id": 2309,
            "name": "Trample",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2318,
            "name": "Prestige",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2309,
                3
              ]
            ]
          },
          {
            "id": 2313,
            "name": "Force of Vanguard",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 249,
            "name": "Guard",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 250,
            "name": "Smite",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                249,
                5
              ]
            ]
          },
          {
            "id": 251,
            "name": "Shield Boomerang",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                250,
                3
              ]
            ]
          },
          {
            "id": 252,
            "name": "Shield Reflect",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                251,
                3
              ]
            ]
          },
          {
            "id": 2311,
            "name": "Reflect Damage Reduction",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                252,
                5
              ]
            ]
          },
          {
            "id": 5013,
            "name": "King's Grace",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2311,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "VIT",
            40
          ],
          [
            "STR",
            25
          ],
          [
            "VIT",
            70
          ],
          [
            "STR",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            90
          ],
          [
            "STR",
            65
          ],
          [
            "VIT",
            99
          ],
          [
            "STR",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Paladin"
    ],
    "serverName": "Royal_Guard_T",
    "alternateNames": []
  },
  {
    "name": "Warlock",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Elemental caster",
        "stats": "INT then DEX and some VIT.",
        "skills": [
          {
            "name": "Hell Inferno",
            "cap": 5,
            "id": "WL_HELLINFERNO"
          },
          {
            "name": "Crimson Rock",
            "cap": 5,
            "id": "WL_CRIMSONROCK"
          },
          {
            "name": "Chain Lightning",
            "cap": 5,
            "id": "WL_CHAINLIGHTNING"
          },
          {
            "name": "Recognized Spell",
            "cap": 5,
            "id": "WL_RECOGNIZEDSPELL"
          }
        ],
        "note": "Choose a primary damage element first. Switch elements for resistant enemies.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Warlock"
          ]
        ],
        "plan": [
          {
            "id": 20,
            "name": "Lightning Bolt",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 10,
            "name": "Sight",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 81,
            "name": "Sightrasher",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                20,
                1
              ],
              [
                10,
                1
              ]
            ]
          },
          {
            "id": 21,
            "name": "Thunderstorm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                20,
                4
              ]
            ]
          },
          {
            "id": 83,
            "name": "Meteor Storm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                81,
                2
              ],
              [
                21,
                1
              ]
            ]
          },
          {
            "id": 2222,
            "name": "Summon Fire Ball",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                83,
                1
              ]
            ]
          },
          {
            "id": 2211,
            "name": "Crimson Rock",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2222,
                1
              ]
            ]
          },
          {
            "id": 2212,
            "name": "Hell Inferno",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2211,
                2
              ]
            ]
          },
          {
            "id": 11,
            "name": "Napalm Beat",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 84,
            "name": "Jupitel Thunder",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                11,
                1
              ],
              [
                20,
                1
              ]
            ]
          },
          {
            "id": 85,
            "name": "Lord of Vermilion",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                21,
                1
              ],
              [
                84,
                5
              ]
            ]
          },
          {
            "id": 2223,
            "name": "Summon Lightning Ball",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                85,
                1
              ]
            ]
          },
          {
            "id": 2214,
            "name": "Chain Lightning",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2223,
                1
              ]
            ]
          },
          {
            "id": 2208,
            "name": "Radius",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2210,
            "name": "Drain Life",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2208,
                1
              ]
            ]
          },
          {
            "id": 2202,
            "name": "Soul Expansion",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2210,
                1
              ]
            ]
          },
          {
            "id": 2201,
            "name": "White Imprison",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2202,
                3
              ]
            ]
          },
          {
            "id": 2209,
            "name": "Stasis",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2210,
                1
              ]
            ]
          },
          {
            "id": 2230,
            "name": "Release",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2206,
            "name": "Recognized Spell",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2201,
                1
              ],
              [
                2209,
                1
              ],
              [
                2230,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Wizard"
    ],
    "serverName": "Warlock_T",
    "alternateNames": []
  },
  {
    "name": "Sorcerer",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Area caster",
        "stats": "INT then DEX, with VIT for survivability.",
        "skills": [
          {
            "name": "Psychic Wave",
            "cap": 5,
            "id": "SO_PSYCHIC_WAVE"
          },
          {
            "name": "Diamond Dust",
            "cap": 5,
            "id": "SO_DIAMONDDUST"
          },
          {
            "name": "Earth Grave",
            "cap": 5,
            "id": "SO_EARTHGRAVE"
          },
          {
            "name": "Summon Wind Spirit Ventus",
            "cap": 3,
            "id": "SO_SUMMON_VENTUS"
          }
        ],
        "note": "Pick an elemental spirit to complement Psychic Wave and keep your Professor SP tools.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Sorcerer"
          ]
        ],
        "plan": [
          {
            "id": 274,
            "name": "Study",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 276,
            "name": "Magic Rod",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                274,
                4
              ]
            ]
          },
          {
            "id": 277,
            "name": "Spell Breaker",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                276,
                1
              ]
            ]
          },
          {
            "id": 289,
            "name": "Dispell",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                277,
                3
              ]
            ]
          },
          {
            "id": 2449,
            "name": "Psychic Wave",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                289,
                2
              ]
            ]
          },
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 281,
            "name": "Endow Tsunami",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                14,
                1
              ],
              [
                274,
                5
              ]
            ]
          },
          {
            "id": 286,
            "name": "Deluge",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                281,
                2
              ]
            ]
          },
          {
            "id": 2447,
            "name": "Diamond Dust",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                286,
                3
              ]
            ]
          },
          {
            "id": 16,
            "name": "Stone Curse",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 283,
            "name": "Endow Quake",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                16,
                1
              ],
              [
                274,
                5
              ]
            ]
          },
          {
            "id": 90,
            "name": "Earth Spike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                283,
                1
              ]
            ]
          },
          {
            "id": 2446,
            "name": "Earth Grave",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                90,
                5
              ]
            ]
          },
          {
            "id": 20,
            "name": "Lightning Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 282,
            "name": "Endow Tornado",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                20,
                1
              ],
              [
                274,
                5
              ]
            ]
          },
          {
            "id": 287,
            "name": "Whirlwind",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                282,
                2
              ]
            ]
          },
          {
            "id": 2454,
            "name": "Varetyr Spear",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                283,
                1
              ],
              [
                287,
                4
              ]
            ]
          },
          {
            "id": 19,
            "name": "Fire Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 280,
            "name": "Endow Blaze",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                19,
                1
              ],
              [
                274,
                5
              ]
            ]
          },
          {
            "id": 2462,
            "name": "Four Spirit Analysis",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                280,
                1
              ],
              [
                281,
                1
              ],
              [
                282,
                1
              ],
              [
                283,
                1
              ]
            ]
          },
          {
            "id": 2456,
            "name": "Spirit Control",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2462,
                1
              ]
            ]
          },
          {
            "id": 2459,
            "name": "Summon Wind Spirit Ventus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2454,
                3
              ],
              [
                2456,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Professor"
    ],
    "serverName": "Sorcerer_T",
    "alternateNames": []
  },
  {
    "name": "Mechanic",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Madogear",
        "stats": "DEX for hits, STR for physical damage and VIT for safety.",
        "skills": [
          {
            "name": "Madogear License",
            "cap": 5,
            "id": "NC_MADOLICENCE"
          },
          {
            "name": "Boost Knuckle",
            "cap": 5,
            "id": "NC_BOOSTKNUCKLE"
          },
          {
            "name": "Arm Cannon",
            "cap": 5,
            "id": "NC_ARMSCANNON"
          },
          {
            "name": "Emergency Cool",
            "cap": 1,
            "id": "NC_EMERGENCYCOOL"
          }
        ],
        "note": "Get a Madogear and bring the fuel and cannon ammunition the attacks consume.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Mechanic"
          ]
        ],
        "plan": [
          {
            "id": 2255,
            "name": "Madogear License",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2256,
            "name": "Boost Knuckle",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2255,
                1
              ]
            ]
          },
          {
            "id": 2258,
            "name": "Vulcan Arm",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2256,
                2
              ]
            ]
          },
          {
            "id": 2259,
            "name": "Flame Launcher",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2258,
                1
              ]
            ]
          },
          {
            "id": 2260,
            "name": "Cold Slower",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2258,
                3
              ]
            ]
          },
          {
            "id": 2261,
            "name": "Arm Cannon",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2259,
                2
              ],
              [
                2260,
                2
              ]
            ]
          },
          {
            "id": 2266,
            "name": "Mainframe Restructure",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2255,
                4
              ]
            ]
          },
          {
            "id": 2267,
            "name": "Self Destruction",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2266,
                2
              ]
            ]
          },
          {
            "id": 2269,
            "name": "Emergency Cool",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2267,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "STR",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "STR",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "STR",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "STR",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Axe build",
        "stats": "STR first, then VIT and enough DEX for hits.",
        "skills": [
          {
            "name": "Axe Training",
            "cap": 10,
            "id": "NC_TRAININGAXE"
          },
          {
            "name": "Axe Boomerang",
            "cap": 5,
            "id": "NC_AXEBOOMERANG"
          },
          {
            "name": "Axe Tornado",
            "cap": 5,
            "id": "NC_AXETORNADO"
          },
          {
            "name": "Power Swing",
            "cap": 10,
            "id": "NC_POWERSWING"
          }
        ],
        "note": "Choose the axe branch if you want to fight on foot.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Mechanic"
          ]
        ],
        "plan": [
          {
            "id": 2276,
            "name": "Axe Training",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2278,
            "name": "Axe Boomerang",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2276,
                1
              ]
            ]
          },
          {
            "id": 2280,
            "name": "Axe Tornado",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2276,
                1
              ]
            ]
          },
          {
            "id": 2279,
            "name": "Power Swing",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2278,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Whitesmith"
    ],
    "serverName": "Mechanic_T",
    "alternateNames": []
  },
  {
    "name": "Genetic",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Cart damage",
        "stats": "STR and INT first, DEX for casting, then VIT.",
        "skills": [
          {
            "name": "Cart Remodeling",
            "cap": 5,
            "id": "GN_REMODELING_CART"
          },
          {
            "name": "Cart Boost",
            "cap": 5,
            "id": "GN_CARTBOOST"
          },
          {
            "name": "Cart Cannon",
            "cap": 5,
            "id": "GN_CARTCANNON"
          },
          {
            "name": "Cart Tornado",
            "cap": 10,
            "id": "GN_CART_TORNADO"
          }
        ],
        "note": "Bring the right cannonballs and keep a cart equipped.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Genetic"
          ]
        ],
        "plan": [
          {
            "id": 2475,
            "name": "Cart Remodeling",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2478,
            "name": "Cart Boost",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2475,
                3
              ]
            ]
          },
          {
            "id": 2477,
            "name": "Cart Cannon",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2475,
                2
              ]
            ]
          },
          {
            "id": 2476,
            "name": "Cart Tornado",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2475,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Creator"
    ],
    "serverName": "Genetic_T",
    "alternateNames": [
      "Geneticist"
    ]
  },
  {
    "name": "Arch Bishop",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Party healer",
        "stats": "INT and DEX first, then VIT.",
        "skills": [
          {
            "name": "Clementia",
            "cap": 3,
            "id": "AB_CLEMENTIA"
          },
          {
            "name": "Canto Candidus",
            "cap": 3,
            "id": "AB_CANTO"
          },
          {
            "name": "Coluceo Heal",
            "cap": 3,
            "id": "AB_CHEAL"
          },
          {
            "name": "Highness Heal",
            "cap": 5,
            "id": "AB_HIGHNESSHEAL"
          },
          {
            "name": "Praefatio",
            "cap": 10,
            "id": "AB_PRAEFATIO"
          }
        ],
        "note": "Keep your High Priest support tools for situations the new group skills do not cover.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Arch_Bishop"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 2041,
            "name": "Clementia",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                34,
                1
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 29,
            "name": "Increase AGI",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                3
              ]
            ]
          },
          {
            "id": 2042,
            "name": "Canto Candidus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                29,
                1
              ]
            ]
          },
          {
            "id": 2043,
            "name": "Coluceo Heal",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                1
              ]
            ]
          },
          {
            "id": 2050,
            "name": "Renovatio",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2043,
                3
              ]
            ]
          },
          {
            "id": 2051,
            "name": "Highness Heal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2050,
                1
              ]
            ]
          },
          {
            "id": 33,
            "name": "Angelus",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 73,
            "name": "Kyrie Eleison",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                2
              ]
            ]
          },
          {
            "id": 2045,
            "name": "Praefatio",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                73,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Adoramus",
        "stats": "INT first, then DEX and VIT.",
        "skills": [
          {
            "name": "Judex",
            "cap": 10,
            "id": "AB_JUDEX"
          },
          {
            "name": "Ancilla",
            "cap": 1,
            "id": "AB_ANCILLA"
          },
          {
            "name": "Oratio",
            "cap": 10,
            "id": "AB_ORATIO"
          },
          {
            "name": "Adoramus",
            "cap": 10,
            "id": "AB_ADORAMUS"
          }
        ],
        "note": "Plan the holy-damage branch deliberately. Use other tools against holy-resistant foes.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Arch_Bishop"
          ]
        ],
        "plan": [
          {
            "id": 72,
            "name": "Status Recovery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 9,
            "name": "Increase SP Recovery",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 54,
            "name": "Resurrection",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                72,
                1
              ],
              [
                9,
                4
              ]
            ]
          },
          {
            "id": 24,
            "name": "Ruwach",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 76,
            "name": "Lex Divina",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                24,
                1
              ]
            ]
          },
          {
            "id": 77,
            "name": "Turn Undead",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                54,
                1
              ],
              [
                76,
                3
              ]
            ]
          },
          {
            "id": 2038,
            "name": "Judex",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                77,
                1
              ]
            ]
          },
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 34,
            "name": "Blessing",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                5
              ]
            ]
          },
          {
            "id": 2041,
            "name": "Clementia",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                34,
                1
              ]
            ]
          },
          {
            "id": 2039,
            "name": "Ancilla",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2041,
                3
              ]
            ]
          },
          {
            "id": 33,
            "name": "Angelus",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 73,
            "name": "Kyrie Eleison",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                33,
                2
              ]
            ]
          },
          {
            "id": 2045,
            "name": "Praefatio",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                73,
                1
              ]
            ]
          },
          {
            "id": 2046,
            "name": "Oratio",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2045,
                5
              ]
            ]
          },
          {
            "id": 31,
            "name": "Aqua Benedicta",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 66,
            "name": "Impositio Manus",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 68,
            "name": "Aspersio",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                31,
                1
              ],
              [
                66,
                3
              ]
            ]
          },
          {
            "id": 28,
            "name": "Heal",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 70,
            "name": "Sanctuary",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                28,
                1
              ]
            ]
          },
          {
            "id": 12,
            "name": "Safety Wall",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                68,
                4
              ],
              [
                70,
                3
              ]
            ]
          },
          {
            "id": 78,
            "name": "Lex Aeterna",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                76,
                5
              ]
            ]
          },
          {
            "id": 79,
            "name": "Magnus Exorcismus",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                12,
                1
              ],
              [
                78,
                1
              ],
              [
                77,
                3
              ]
            ]
          },
          {
            "id": 2040,
            "name": "Adoramus",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                79,
                1
              ],
              [
                2038,
                5
              ],
              [
                2039,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "High Priest"
    ],
    "serverName": "Arch_Bishop_T",
    "alternateNames": []
  },
  {
    "name": "Sura",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Combo brawler",
        "stats": "STR and VIT first, then DEX for hits and some INT for SP.",
        "skills": [
          {
            "name": "Dragon Combo",
            "cap": 10,
            "id": "SR_DRAGONCOMBO"
          },
          {
            "name": "Fallen Empire",
            "cap": 10,
            "id": "SR_FALLENEMPIRE"
          },
          {
            "name": "Tiger Cannon",
            "cap": 10,
            "id": "SR_TIGERCANNON"
          },
          {
            "name": "Raising Dragon",
            "cap": 10,
            "id": "SR_RAISINGDRAGON"
          }
        ],
        "note": "Learn the combo steps in prerequisite order and keep Champion's spirit tools.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Sura"
          ]
        ],
        "plan": [
          {
            "id": 22,
            "name": "Divine Protection",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 23,
            "name": "Demon Bane",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                22,
                3
              ]
            ]
          },
          {
            "id": 259,
            "name": "Iron Fists",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                23,
                10
              ],
              [
                22,
                10
              ]
            ]
          },
          {
            "id": 261,
            "name": "Summon Spirit Sphere",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                2
              ]
            ]
          },
          {
            "id": 265,
            "name": "Dodge",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                259,
                5
              ],
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 263,
            "name": "Raging Trifecta Blow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                265,
                5
              ]
            ]
          },
          {
            "id": 2326,
            "name": "Dragon Combo",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                263,
                5
              ]
            ]
          },
          {
            "id": 2329,
            "name": "Fallen Empire",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2326,
                3
              ]
            ]
          },
          {
            "id": 2330,
            "name": "Tiger Cannon",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2329,
                3
              ]
            ]
          },
          {
            "id": 2341,
            "name": "Power Velocity",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ]
            ]
          },
          {
            "id": 2338,
            "name": "Raising Dragon",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                261,
                5
              ],
              [
                2341,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "STR",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "INT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "STR",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Champion"
    ],
    "serverName": "Sura_T",
    "alternateNames": [
      "Shura"
    ]
  },
  {
    "name": "Guillotine Cross",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Katar damage",
        "stats": "STR and AGI first, DEX for hits, then VIT. Add LUK if you play a crit route.",
        "skills": [
          {
            "name": "Rolling Cutter",
            "cap": 5,
            "id": "GC_ROLLINGCUTTER"
          },
          {
            "name": "Cross Ripper Slasher",
            "cap": 5,
            "id": "GC_CROSSRIPPERSLASHER"
          },
          {
            "name": "Cross Impact",
            "cap": 5,
            "id": "GC_CROSSIMPACT"
          },
          {
            "name": "Dark Claw",
            "cap": 5,
            "id": "GC_DARKCROW"
          }
        ],
        "note": "Rolling Cutter handles groups; Cross Impact gives single-target burst.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Guillotine_Cross"
          ]
        ],
        "plan": [
          {
            "id": 134,
            "name": "Katar Mastery",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 136,
            "name": "Sonic Blow",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                134,
                4
              ]
            ]
          },
          {
            "id": 2036,
            "name": "Rolling Cutter",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                136,
                10
              ]
            ]
          },
          {
            "id": 2037,
            "name": "Cross Ripper Slasher",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2036,
                1
              ]
            ]
          },
          {
            "id": 2022,
            "name": "Cross Impact",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                136,
                10
              ]
            ]
          },
          {
            "id": 2023,
            "name": "Dark Illusion",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2022,
                3
              ]
            ]
          },
          {
            "id": 5001,
            "name": "Dark Claw",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2023,
                5
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "DEX",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "LUK",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "LUK",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Assassin Cross"
    ],
    "serverName": "Guillotine_Cross_T",
    "alternateNames": []
  },
  {
    "name": "Shadow Chaser",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Bow and copied skills",
        "stats": "DEX first, then AGI or INT depending on the copied skill; add some VIT.",
        "skills": [
          {
            "name": "Reproduce",
            "cap": 10,
            "id": "SC_REPRODUCE"
          },
          {
            "name": "Triangle Shot",
            "cap": 10,
            "id": "SC_TRIANGLESHOT"
          },
          {
            "name": "Feint Bomb",
            "cap": 10,
            "id": "SC_FEINTBOMB"
          },
          {
            "name": "Emergency Escape",
            "cap": 5,
            "id": "SC_ESCAPE"
          }
        ],
        "note": "Choose the copied skill before locking in stats. It determines whether INT is worthwhile.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Shadow_Chaser"
          ]
        ],
        "plan": [
          {
            "id": 50,
            "name": "Steal",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 210,
            "name": "Snatcher",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                1
              ]
            ]
          },
          {
            "id": 211,
            "name": "Mug",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                210,
                4
              ]
            ]
          },
          {
            "id": 212,
            "name": "Back Stab",
            "target": 4,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                4
              ]
            ]
          },
          {
            "id": 51,
            "name": "Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                50,
                5
              ]
            ]
          },
          {
            "id": 213,
            "name": "Stalk",
            "target": 2,
            "base": 0,
            "job": 0,
            "needs": [
              [
                51,
                1
              ]
            ]
          },
          {
            "id": 214,
            "name": "Sightless Mind",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                2
              ],
              [
                213,
                2
              ]
            ]
          },
          {
            "id": 219,
            "name": "Plagiarism",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                212,
                4
              ],
              [
                214,
                5
              ]
            ]
          },
          {
            "id": 225,
            "name": "Intimidate",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                219,
                5
              ]
            ]
          },
          {
            "id": 2285,
            "name": "Reproduce",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                225,
                5
              ]
            ]
          },
          {
            "id": 44,
            "name": "Vulture's Eye",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 46,
            "name": "Double Strafe",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                44,
                10
              ]
            ]
          },
          {
            "id": 2288,
            "name": "Triangle Shot",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                46,
                7
              ]
            ]
          },
          {
            "id": 218,
            "name": "Divest Helm",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                211,
                2
              ]
            ]
          },
          {
            "id": 216,
            "name": "Divest Shield",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                218,
                5
              ]
            ]
          },
          {
            "id": 223,
            "name": "Slyness",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                216,
                3
              ]
            ]
          },
          {
            "id": 222,
            "name": "Remover",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                223,
                1
              ]
            ]
          },
          {
            "id": 221,
            "name": "Piece",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                222,
                1
              ]
            ]
          },
          {
            "id": 2299,
            "name": "Man Hole",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                221,
                1
              ]
            ]
          },
          {
            "id": 2300,
            "name": "Dimension Door",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2299,
                1
              ]
            ]
          },
          {
            "id": 2304,
            "name": "Feint Bomb",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2300,
                3
              ]
            ]
          },
          {
            "id": 5010,
            "name": "Emergency Escape",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2288,
                2
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Stalker"
    ],
    "serverName": "Shadow_Chaser_T",
    "alternateNames": []
  },
  {
    "name": "Ranger",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Bow and Warg",
        "stats": "DEX first, then AGI. Add LUK if relying on automatic Warg hits and VIT if needed.",
        "skills": [
          {
            "name": "Aimed Bolt",
            "cap": 10,
            "id": "RA_AIMEDBOLT"
          },
          {
            "name": "Arrow Storm",
            "cap": 10,
            "id": "RA_ARROWSTORM"
          },
          {
            "name": "Warg Mastery",
            "cap": 1,
            "id": "RA_WUGMASTERY"
          },
          {
            "name": "Warg Strike",
            "cap": 5,
            "id": "RA_WUGSTRIKE"
          },
          {
            "name": "Tooth of Warg",
            "cap": 10,
            "id": "RA_TOOTHOFWUG"
          }
        ],
        "note": "Aimed Bolt is the single-target route. Use Arrow Storm on groups.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Ranger"
          ]
        ],
        "plan": [
          {
            "id": 115,
            "name": "Skid Trap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 117,
            "name": "Ankle Snare",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                115,
                1
              ]
            ]
          },
          {
            "id": 2236,
            "name": "Aimed Bolt",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                117,
                5
              ]
            ]
          },
          {
            "id": 2233,
            "name": "Arrow Storm",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2236,
                5
              ]
            ]
          },
          {
            "id": 2240,
            "name": "Warg Mastery",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2245,
            "name": "Tooth of Warg",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2240,
                1
              ]
            ]
          },
          {
            "id": 2243,
            "name": "Warg Strike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2245,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "AGI",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "AGI",
            45
          ],
          [
            "LUK",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "AGI",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "AGI",
            75
          ],
          [
            "LUK",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Sniper"
    ],
    "serverName": "Ranger_T",
    "alternateNames": []
  },
  {
    "name": "Minstrel",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Song support and bow leveling",
        "stats": "DEX for bow damage, INT for SP and song utility, then VIT.",
        "skills": [
          {
            "name": "Lesson",
            "cap": 10,
            "id": "WM_LESSON"
          },
          {
            "name": "Windmill Rush Attack",
            "cap": 5,
            "id": "MI_RUSH_WINDMILL"
          },
          {
            "name": "Severe Rainstorm",
            "cap": 5,
            "id": "WM_SEVERE_RAINSTORM"
          },
          {
            "name": "Song of Mana",
            "cap": 5,
            "id": "WM_SONG_OF_MANA"
          }
        ],
        "note": "Keep Poem of Bragi. Choose Severe Rainstorm if you also level with a bow.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Minstrel"
          ]
        ],
        "plan": [
          {
            "id": 2412,
            "name": "Lesson",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2422,
            "name": "Deep Sleep Lullaby",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2412,
                1
              ]
            ]
          },
          {
            "id": 2381,
            "name": "Windmill Rush Attack",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 315,
            "name": "Music Lessons",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 316,
            "name": "Melody Strike",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                315,
                3
              ]
            ]
          },
          {
            "id": 2418,
            "name": "Severe Rainstorm",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                316,
                5
              ]
            ]
          },
          {
            "id": 2382,
            "name": "Echo Song",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 2383,
            "name": "Harmonize",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 2427,
            "name": "Song of Mana",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2381,
                1
              ],
              [
                2382,
                1
              ],
              [
                2383,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Clown"
    ],
    "serverName": "Minstrel_T",
    "alternateNames": [
      "Maestro",
      "Wandering Minstrel"
    ]
  },
  {
    "name": "Wanderer",
    "category": "Modded third jobs",
    "builds": [
      {
        "title": "Dance support and bow leveling",
        "stats": "DEX for bow damage, INT for SP and song utility, then VIT.",
        "skills": [
          {
            "name": "Lesson",
            "cap": 10,
            "id": "WM_LESSON"
          },
          {
            "name": "Swing Dance",
            "cap": 5,
            "id": "WA_SWING_DANCE"
          },
          {
            "name": "Severe Rainstorm",
            "cap": 5,
            "id": "WM_SEVERE_RAINSTORM"
          },
          {
            "name": "Song of Mana",
            "cap": 5,
            "id": "WM_SONG_OF_MANA"
          }
        ],
        "note": "Keep Service for You. Choose Severe Rainstorm if you also level with a bow.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Wanderer"
          ]
        ],
        "plan": [
          {
            "id": 2412,
            "name": "Lesson",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2422,
            "name": "Deep Sleep Lullaby",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2412,
                1
              ]
            ]
          },
          {
            "id": 2350,
            "name": "Swing Dance",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 323,
            "name": "Dance Lessons",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 324,
            "name": "Throw Arrow",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                323,
                3
              ]
            ]
          },
          {
            "id": 2418,
            "name": "Severe Rainstorm",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                324,
                5
              ]
            ]
          },
          {
            "id": 2351,
            "name": "Symphony of Lovers",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 2352,
            "name": "Moonlit Serenade",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2422,
                1
              ]
            ]
          },
          {
            "id": 2427,
            "name": "Song of Mana",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2350,
                1
              ],
              [
                2351,
                1
              ],
              [
                2352,
                1
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "INT",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "DEX",
            70
          ],
          [
            "INT",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "INT",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "DEX",
            99
          ],
          [
            "INT",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Gypsy"
    ],
    "serverName": "Wanderer_T",
    "alternateNames": []
  },
  {
    "name": "Kagerou",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Physical kunai",
        "stats": "STR and DEX first, then VIT.",
        "skills": [
          {
            "name": "Cross Slash",
            "cap": 10,
            "id": "KO_JYUMONJIKIRI"
          },
          {
            "name": "Kunai Explosion",
            "cap": 5,
            "id": "KO_BAKURETSU"
          },
          {
            "name": "Kunai Splash",
            "cap": 5,
            "id": "KO_HAPPOKUNAI"
          },
          {
            "name": "Pure Soul",
            "cap": 5,
            "id": "KO_MEIKYOUSISUI"
          }
        ],
        "note": "Bring the right kunai for your attack. Use Pure Soul to recover between fights.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Kagerou"
          ]
        ],
        "plan": [
          {
            "id": 527,
            "name": "Improvised Defense",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 529,
            "name": "Shadow Leap",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                527,
                1
              ]
            ]
          },
          {
            "id": 528,
            "name": "Vanishing Slash",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                529,
                1
              ]
            ]
          },
          {
            "id": 530,
            "name": "Shadow Slash",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                528,
                5
              ]
            ]
          },
          {
            "id": 3001,
            "name": "Shadow Hiding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                530,
                5
              ]
            ]
          },
          {
            "id": 3004,
            "name": "Cross Slash",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3001,
                1
              ]
            ]
          },
          {
            "id": 522,
            "name": "Shuriken Training",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 523,
            "name": "Throw Shuriken",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                522,
                1
              ]
            ]
          },
          {
            "id": 524,
            "name": "Throw Kunai",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                523,
                5
              ]
            ]
          },
          {
            "id": 3006,
            "name": "Kunai Explosion",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                524,
                5
              ]
            ]
          },
          {
            "id": 3007,
            "name": "Kunai Splash",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3006,
                1
              ]
            ]
          },
          {
            "id": 533,
            "name": "Ninja Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3011,
            "name": "Pure Soul",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                533,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Ninja"
    ],
    "serverName": "Kagerou",
    "alternateNames": []
  },
  {
    "name": "Oboro",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Elemental caster",
        "stats": "INT and DEX first, with VIT for survival.",
        "skills": [
          {
            "name": "16th Night",
            "cap": 5,
            "id": "KO_IZAYOI"
          },
          {
            "name": "Cast Ninja Spell",
            "cap": 1,
            "id": "KO_ZENKAI"
          },
          {
            "name": "Distorted Crescent",
            "cap": 5,
            "id": "OB_ZANGETSU"
          },
          {
            "name": "Pure Soul",
            "cap": 5,
            "id": "KO_MEIKYOUSISUI"
          }
        ],
        "note": "Use 16th Night with the elemental Ninja spells you carried forward.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Oboro"
          ]
        ],
        "plan": [
          {
            "id": 533,
            "name": "Ninja Mastery",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3022,
            "name": "16th Night",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                533,
                5
              ]
            ]
          },
          {
            "id": 3015,
            "name": "Fire Charm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3016,
            "name": "Ice Charm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3017,
            "name": "Wind Charm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3018,
            "name": "Earth Charm",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 3019,
            "name": "Release Ninja Spell",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3015,
                1
              ],
              [
                3016,
                1
              ],
              [
                3017,
                1
              ],
              [
                3018,
                1
              ]
            ]
          },
          {
            "id": 3020,
            "name": "Cast Ninja Spell",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3019,
                1
              ],
              [
                3022,
                1
              ]
            ]
          },
          {
            "id": 527,
            "name": "Improvised Defense",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 529,
            "name": "Shadow Leap",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                527,
                1
              ]
            ]
          },
          {
            "id": 531,
            "name": "Cicada Skin Shed",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                529,
                5
              ]
            ]
          },
          {
            "id": 3021,
            "name": "Illusion - Bewitch",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                531,
                1
              ]
            ]
          },
          {
            "id": 3026,
            "name": "Distorted Crescent",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                3021,
                1
              ]
            ]
          },
          {
            "id": 3011,
            "name": "Pure Soul",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                533,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Ninja"
    ],
    "serverName": "Oboro",
    "alternateNames": []
  },
  {
    "name": "Rebellion",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Revolvers",
        "stats": "DEX first, then VIT for close-range fights, with INT for SP or AGI for basic attacks.",
        "skills": [
          {
            "name": "Rich's Coin",
            "cap": 1,
            "id": "RL_RICHS_COIN"
          },
          {
            "name": "Fire Dance",
            "cap": 10,
            "id": "RL_FIREDANCE"
          },
          {
            "name": "Platinum Alter",
            "cap": 5,
            "id": "RL_P_ALTER"
          },
          {
            "name": "Fallen Angel",
            "cap": 1,
            "id": "RL_FALLEN_ANGEL"
          }
        ],
        "note": "Use revolvers and check whether your ammunition meets each skill's requirements.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Rebellion"
          ]
        ],
        "plan": [
          {
            "id": 500,
            "name": "Flip the Coin",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2552,
            "name": "Rich's Coin",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                500,
                5
              ]
            ]
          },
          {
            "id": 509,
            "name": "Single Action",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 511,
            "name": "Chain Action",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                509,
                1
              ]
            ]
          },
          {
            "id": 515,
            "name": "Rapid Shower",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                511,
                3
              ]
            ]
          },
          {
            "id": 516,
            "name": "Desperado",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                515,
                5
              ]
            ]
          },
          {
            "id": 2561,
            "name": "Fire Dance",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                516,
                1
              ]
            ]
          },
          {
            "id": 2563,
            "name": "Platinum Alter",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2552,
                1
              ]
            ]
          },
          {
            "id": 2564,
            "name": "Fallen Angel",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                516,
                10
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      },
      {
        "title": "Gatling and rifle",
        "stats": "DEX first, then VIT and INT for sustain.",
        "skills": [
          {
            "name": "Round Trip",
            "cap": 10,
            "id": "RL_R_TRIP"
          },
          {
            "name": "Crimson Marker",
            "cap": 1,
            "id": "RL_C_MARKER"
          },
          {
            "name": "Hammer of God",
            "cap": 10,
            "id": "RL_HAMMER_OF_GOD"
          },
          {
            "name": "Rich's Coin",
            "cap": 1,
            "id": "RL_RICHS_COIN"
          }
        ],
        "note": "Round Trip uses a Gatling gun; Hammer of God is a rifle route. Pick the weapon first.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Rebellion"
          ]
        ],
        "plan": [
          {
            "id": 509,
            "name": "Single Action",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 511,
            "name": "Chain Action",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                509,
                1
              ]
            ]
          },
          {
            "id": 515,
            "name": "Rapid Shower",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                511,
                3
              ]
            ]
          },
          {
            "id": 516,
            "name": "Desperado",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                515,
                5
              ]
            ]
          },
          {
            "id": 517,
            "name": "Gatling Fever",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                515,
                7
              ],
              [
                516,
                5
              ]
            ]
          },
          {
            "id": 2567,
            "name": "Fire Rain",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                517,
                1
              ]
            ]
          },
          {
            "id": 2565,
            "name": "Round Trip",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2567,
                1
              ]
            ]
          },
          {
            "id": 500,
            "name": "Flip the Coin",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2560,
            "name": "Crimson Marker",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                500,
                1
              ]
            ]
          },
          {
            "id": 2552,
            "name": "Rich's Coin",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                500,
                5
              ]
            ]
          },
          {
            "id": 512,
            "name": "Tracking",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                509,
                5
              ]
            ]
          },
          {
            "id": 514,
            "name": "Piercing Shot",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                512,
                5
              ]
            ]
          },
          {
            "id": 2553,
            "name": "Mass Spiral",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                514,
                1
              ]
            ]
          },
          {
            "id": 2569,
            "name": "Anti-Material Blast",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2553,
                1
              ]
            ]
          },
          {
            "id": 2571,
            "name": "Hammer of God",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2552,
                1
              ],
              [
                2569,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            40
          ],
          [
            "VIT",
            25
          ],
          [
            "DEX",
            70
          ],
          [
            "VIT",
            45
          ],
          [
            "INT",
            35
          ],
          [
            "DEX",
            90
          ],
          [
            "VIT",
            65
          ],
          [
            "DEX",
            99
          ],
          [
            "VIT",
            75
          ],
          [
            "INT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Gunslinger"
    ],
    "serverName": "Rebellion",
    "alternateNames": [
      "Rebel"
    ]
  },
  {
    "name": "Star Emperor",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Lunar kicks",
        "stats": "STR first, enough DEX to hit, then VIT and AGI.",
        "skills": [
          {
            "name": "Lunar Stance",
            "cap": 3,
            "id": "SJ_LUNARSTANCE"
          },
          {
            "name": "Light of Moon",
            "cap": 5,
            "id": "SJ_LIGHTOFMOON"
          },
          {
            "name": "New Moon Kick",
            "cap": 7,
            "id": "SJ_NEWMOONKICK"
          },
          {
            "name": "Full Moon Kick",
            "cap": 10,
            "id": "SJ_FULLMOONKICK"
          }
        ],
        "note": "Start with one stance and its supporting skills before buying another stance.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Star_Emperor"
          ]
        ],
        "plan": [
          {
            "id": 427,
            "name": "Feeling the Sun Moon and Stars",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 434,
            "name": "Hatred of the Sun Moon and Stars",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2588,
            "name": "Document of Sun Moon and Star",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                427,
                3
              ],
              [
                434,
                3
              ]
            ]
          },
          {
            "id": 2575,
            "name": "Lunar Stance",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2588,
                1
              ]
            ]
          },
          {
            "id": 2579,
            "name": "New Moon Kick",
            "target": 7,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2575,
                1
              ]
            ]
          },
          {
            "id": 2576,
            "name": "Full Moon Kick",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2579,
                7
              ]
            ]
          },
          {
            "id": 2574,
            "name": "Light of Moon",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2576,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "AGI",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ],
          [
            "AGI",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Star Gladiator"
    ],
    "serverName": "Star_Emperor",
    "alternateNames": []
  },
  {
    "name": "Soul Reaper",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Es caster",
        "stats": "INT and DEX first, then VIT.",
        "skills": [
          {
            "name": "Soul Energy Research",
            "cap": 5,
            "id": "SP_SOULENERGY"
          },
          {
            "name": "Soul Collect",
            "cap": 5,
            "id": "SP_SOULCOLLECT"
          },
          {
            "name": "Espa",
            "cap": 10,
            "id": "SP_SPA"
          },
          {
            "name": "Eswhoo",
            "cap": 10,
            "id": "SP_SWHOO"
          }
        ],
        "note": "Learn soul generation early so you can keep casting the attacks.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Soul_Reaper"
          ]
        ],
        "plan": [
          {
            "id": 2609,
            "name": "Soul Collect",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 2611,
            "name": "Soul Energy Research",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2609,
                1
              ]
            ]
          },
          {
            "id": 2607,
            "name": "Soul Reaper",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2609,
                1
              ]
            ]
          },
          {
            "id": 2603,
            "name": "Esha",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2607,
                3
              ]
            ]
          },
          {
            "id": 2602,
            "name": "Espa",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2603,
                1
              ]
            ]
          },
          {
            "id": 2604,
            "name": "Eswhoo",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                2602,
                3
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Soul Linker"
    ],
    "serverName": "Soul_Reaper",
    "alternateNames": []
  },
  {
    "name": "Expanded Super Novice",
    "category": "Modded expanded jobs",
    "builds": [
      {
        "title": "Magic hybrid",
        "stats": "INT and DEX first, then VIT.",
        "skills": [
          {
            "name": "Jupitel Thunder",
            "cap": 10,
            "id": "WZ_JUPITEL"
          },
          {
            "name": "Storm Gust",
            "cap": 10,
            "id": "WZ_STORMGUST"
          },
          {
            "name": "Quagmire",
            "cap": 5,
            "id": "WZ_QUAGMIRE"
          },
          {
            "name": "Help Angel",
            "cap": 1,
            "id": "NV_HELPANGEL"
          }
        ],
        "note": "Choose a damage element and carry forward the Mage and Acolyte support skills you use.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Expanded_Super_Novice"
          ]
        ],
        "plan": [
          {
            "id": 11,
            "name": "Napalm Beat",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 20,
            "name": "Lightning Bolt",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 84,
            "name": "Jupitel Thunder",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                11,
                1
              ],
              [
                20,
                1
              ]
            ]
          },
          {
            "id": 14,
            "name": "Cold Bolt",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 15,
            "name": "Frost Diver",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                14,
                5
              ]
            ]
          },
          {
            "id": 89,
            "name": "Storm Gust",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                15,
                1
              ],
              [
                84,
                3
              ]
            ]
          },
          {
            "id": 16,
            "name": "Stone Curse",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 90,
            "name": "Earth Spike",
            "target": 3,
            "base": 0,
            "job": 0,
            "needs": [
              [
                16,
                1
              ]
            ]
          },
          {
            "id": 91,
            "name": "Heaven's Drive",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": [
              [
                90,
                3
              ]
            ]
          },
          {
            "id": 92,
            "name": "Quagmire",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": [
              [
                91,
                1
              ]
            ]
          },
          {
            "id": 5076,
            "name": "Help Angel",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          }
        ],
        "statGoals": [
          [
            "INT",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "INT",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "VIT",
            35
          ],
          [
            "INT",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "INT",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      },
      {
        "title": "Physical hybrid",
        "stats": "STR first, DEX for hits, then AGI or VIT.",
        "skills": [
          {
            "name": "Break Through",
            "cap": 5,
            "id": "NV_BREAKTHROUGH"
          },
          {
            "name": "Weapon Research",
            "cap": 10,
            "id": "BS_WEAPONRESEARCH"
          },
          {
            "name": "Holy Cross",
            "cap": 10,
            "id": "CR_HOLYCROSS"
          },
          {
            "name": "Faith",
            "cap": 10,
            "id": "CR_TRUST"
          }
        ],
        "note": "Pick a weapon and a small set of compatible branches before spending on utility.",
        "sources": [
          [
            "Ragnarok Offline endgame class mods",
            "https://github.com/BlaXun/ro-endgame-classes"
          ],
          [
            "iRO guide (Renewal reference)",
            "https://irowiki.org/wiki/Expanded_Super_Novice"
          ]
        ],
        "plan": [
          {
            "id": 5075,
            "name": "Break Through",
            "target": 5,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 105,
            "name": "Hilt Binding",
            "target": 1,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 107,
            "name": "Weaponry Research",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                105,
                1
              ]
            ]
          },
          {
            "id": 248,
            "name": "Faith",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": []
          },
          {
            "id": 253,
            "name": "Holy Cross",
            "target": 10,
            "base": 0,
            "job": 0,
            "needs": [
              [
                248,
                7
              ]
            ]
          }
        ],
        "statGoals": [
          [
            "DEX",
            15
          ],
          [
            "STR",
            40
          ],
          [
            "DEX",
            25
          ],
          [
            "VIT",
            20
          ],
          [
            "STR",
            70
          ],
          [
            "DEX",
            45
          ],
          [
            "AGI",
            35
          ],
          [
            "VIT",
            35
          ],
          [
            "STR",
            90
          ],
          [
            "DEX",
            65
          ],
          [
            "VIT",
            50
          ],
          [
            "STR",
            99
          ],
          [
            "DEX",
            75
          ],
          [
            "AGI",
            75
          ],
          [
            "VIT",
            75
          ]
        ]
      }
    ],
    "parents": [
      "Super Novice"
    ],
    "serverName": "Super_Novice_E",
    "alternateNames": [
      "Super Novice Expanded",
      "Super Novice E",
      "Supernovice E"
    ]
  }
];
