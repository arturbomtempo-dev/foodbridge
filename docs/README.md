# FoodBridge Documentation

This directory holds the FoodBridge project report, split into chapters, along with the BPMN diagrams, the data model, the wireframes and the screenshots it references. The project overview, setup instructions and links are in the [main README](../README.md).

> **Note:** the documents were written in Brazilian Portuguese as part of a Software Engineering course. The descriptions below are in English for convenience.

## Chapters

| Chapter | Document                                                     | Description                                                                                                  |
| ------- | ------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| 1       | [Introduction](01-introduction.md)                           | Team, abstract, context, problem, objectives, justification and references.                                  |
| 2       | [Process Participants](02-process-participants.md)           | Roles of the donor establishments and the social organizations in the donation process.                      |
| 3       | [Business Process Modeling](03-business-process-modeling.md) | Analysis of the current situation, overview of the proposed solution and the index of the modeled processes. |
| 4       | [Solution Design](04-solution-design.md)                     | Relational data model and the technologies used to build the platform.                                       |
| 5       | [Performance Indicators](05-performance-indicators.md)       | Indicators used to measure organization satisfaction, organizations reached and donations by cause.          |
| 6       | [User Interface](06-user-interface.md)                       | Screenshots of the implemented platform, organized by process.                                               |
| 7       | [Conclusion](07-conclusion.md)                               | Overall results and the individual reflections of each team member.                                          |

## Processes

Each business process is detailed in [`processes/`](processes) with its BPMN model and, for every activity, the wireframe of the screen with its fields and commands.

| ID  | Process                                                            | Description                                                                                          |
| --- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------- |
| 1   | [Donor management](processes/01-donor-management.md)               | Login, sign up, profile view and update, statistics and account deletion of donors.                  |
| 2   | [Organization management](processes/02-organization-management.md) | Login, sign up, profile view and update and account deletion of social organizations.                |
| 3   | [Donation management](processes/03-donation-management.md)         | Donation listing, creation, update and deletion, plus the request, acceptance and cancellation flow. |
| 4   | [Donation evaluation](processes/04-donation-evaluation.md)         | Rating and feedback given by the organization to the donor after an accepted donation.               |

## Diagrams

| Diagram                                                                          | Description                                                                                     |
| -------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| [`data-model.png`](diagrams/data-model.png)                                      | Relational data model with donors, organizations, donations, donation requests and evaluations. |
| [`01-donor-management.png`](diagrams/bpmn/01-donor-management.png)               | BPMN model of the donor management process.                                                     |
| [`02-organization-management.png`](diagrams/bpmn/02-organization-management.png) | BPMN model of the organization management process.                                              |
| [`03-donation-management.png`](diagrams/bpmn/03-donation-management.png)         | BPMN model of the donation management process.                                                  |
| [`04-donation-evaluation.png`](diagrams/bpmn/04-donation-evaluation.png)         | BPMN model of the donation evaluation process.                                                  |

## Images

The image folders follow the numbering of the processes, and `screenshots/00-home/` holds the sections of the home page.

| Folder                                      | Contents                                                   |
| ------------------------------------------- | ---------------------------------------------------------- |
| [`images/wireframes/`](images/wireframes)   | Wireframes shown in the activity details of each process.  |
| [`images/screenshots/`](images/screenshots) | Screenshots of the implemented platform used in chapter 6. |

## License

The documentation, diagrams and images in this directory are licensed under the [Creative Commons Attribution 4.0 International License (CC BY 4.0)](LICENSE.md). The source code of the project is licensed under the [MIT License](../LICENSE.md).
