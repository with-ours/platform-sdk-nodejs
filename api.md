# AllowedEvents

Types:

- <code><a href="./src/resources/allowed-events.ts">AllowedEventListResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventCreateResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventRetrieveResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventUpdateResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventDeleteResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventAddDestinationResponse</a></code>
- <code><a href="./src/resources/allowed-events.ts">AllowedEventRemoveDestinationResponse</a></code>

Methods:

- <code title="get /rest/v1/allowed-events">client.allowedEvents.<a href="./src/resources/allowed-events.ts">list</a>() -> AllowedEventListResponse</code>
- <code title="post /rest/v1/allowed-events">client.allowedEvents.<a href="./src/resources/allowed-events.ts">create</a>({ ...params }) -> AllowedEventCreateResponse</code>
- <code title="get /rest/v1/allowed-events/{id}">client.allowedEvents.<a href="./src/resources/allowed-events.ts">retrieve</a>(id) -> AllowedEventRetrieveResponse</code>
- <code title="patch /rest/v1/allowed-events/{id}">client.allowedEvents.<a href="./src/resources/allowed-events.ts">update</a>(id, { ...params }) -> AllowedEventUpdateResponse</code>
- <code title="delete /rest/v1/allowed-events/{id}">client.allowedEvents.<a href="./src/resources/allowed-events.ts">delete</a>(id) -> AllowedEventDeleteResponse</code>
- <code title="post /rest/v1/allowed-events/{id}/destinations">client.allowedEvents.<a href="./src/resources/allowed-events.ts">addDestination</a>(id, { ...params }) -> AllowedEventAddDestinationResponse</code>
- <code title="delete /rest/v1/allowed-events/{id}/destinations">client.allowedEvents.<a href="./src/resources/allowed-events.ts">removeDestination</a>(id, { ...params }) -> AllowedEventRemoveDestinationResponse</code>

# Attribution

Types:

- <code><a href="./src/resources/attribution.ts">AttributionInitialResponse</a></code>
- <code><a href="./src/resources/attribution.ts">AttributionLastTouchResponse</a></code>
- <code><a href="./src/resources/attribution.ts">AttributionConversionResponse</a></code>
- <code><a href="./src/resources/attribution.ts">AttributionAudienceConversionResponse</a></code>
- <code><a href="./src/resources/attribution.ts">AttributionUtmComparisonResponse</a></code>

Methods:

- <code title="get /rest/v1/attribution/initial">client.attribution.<a href="./src/resources/attribution.ts">initial</a>({ ...params }) -> AttributionInitialResponse</code>
- <code title="get /rest/v1/attribution/last-touch">client.attribution.<a href="./src/resources/attribution.ts">lastTouch</a>({ ...params }) -> AttributionLastTouchResponse</code>
- <code title="get /rest/v1/attribution/conversion">client.attribution.<a href="./src/resources/attribution.ts">conversion</a>({ ...params }) -> AttributionConversionResponse</code>
- <code title="get /rest/v1/attribution/audience-conversion">client.attribution.<a href="./src/resources/attribution.ts">audienceConversion</a>({ ...params }) -> AttributionAudienceConversionResponse</code>
- <code title="get /rest/v1/attribution/utm-comparison">client.attribution.<a href="./src/resources/attribution.ts">utmComparison</a>({ ...params }) -> AttributionUtmComparisonResponse</code>

# AudienceConversionReports

Types:

- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportListResponse</a></code>
- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportCreateResponse</a></code>
- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportRetrieveResponse</a></code>
- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportUpdateResponse</a></code>
- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportDeleteResponse</a></code>
- <code><a href="./src/resources/audience-conversion-reports.ts">AudienceConversionReportResultsResponse</a></code>

Methods:

- <code title="get /rest/v1/audience-conversion-reports">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">list</a>() -> AudienceConversionReportListResponse</code>
- <code title="post /rest/v1/audience-conversion-reports">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">create</a>({ ...params }) -> AudienceConversionReportCreateResponse</code>
- <code title="get /rest/v1/audience-conversion-reports/{id}">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">retrieve</a>(id) -> AudienceConversionReportRetrieveResponse</code>
- <code title="patch /rest/v1/audience-conversion-reports/{id}">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">update</a>(id, { ...params }) -> AudienceConversionReportUpdateResponse</code>
- <code title="delete /rest/v1/audience-conversion-reports/{id}">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">delete</a>(id) -> AudienceConversionReportDeleteResponse</code>
- <code title="get /rest/v1/audience-conversion-reports/{id}/results">client.audienceConversionReports.<a href="./src/resources/audience-conversion-reports.ts">results</a>(id, { ...params }) -> AudienceConversionReportResultsResponse</code>

# ConsentAnalytics

Types:

- <code><a href="./src/resources/consent-analytics.ts">ConsentAnalyticsListResponse</a></code>

Methods:

- <code title="get /rest/v1/consent-analytics">client.consentAnalytics.<a href="./src/resources/consent-analytics.ts">list</a>({ ...params }) -> ConsentAnalyticsListResponse</code>

# ConsentSettings

Types:

- <code><a href="./src/resources/consent-settings.ts">ConsentSettingListResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingCreateResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingRetrieveResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingReplaceResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingUpdateResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingDeleteResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingAnalyticsResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingOverviewResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingAnalyticsMonthlyResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingAnalyticsCapabilitiesResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingPageAnalysisResponse</a></code>
- <code><a href="./src/resources/consent-settings.ts">ConsentSettingAnalyticsByRegionResponse</a></code>

Methods:

- <code title="get /rest/v1/consent-settings">client.consentSettings.<a href="./src/resources/consent-settings.ts">list</a>() -> ConsentSettingListResponse</code>
- <code title="post /rest/v1/consent-settings">client.consentSettings.<a href="./src/resources/consent-settings.ts">create</a>() -> ConsentSettingCreateResponse</code>
- <code title="get /rest/v1/consent-settings/{id}">client.consentSettings.<a href="./src/resources/consent-settings.ts">retrieve</a>(id) -> ConsentSettingRetrieveResponse | null</code>
- <code title="put /rest/v1/consent-settings/{id}">client.consentSettings.<a href="./src/resources/consent-settings.ts">replace</a>(id, { ...params }) -> ConsentSettingReplaceResponse</code>
- <code title="patch /rest/v1/consent-settings/{id}">client.consentSettings.<a href="./src/resources/consent-settings.ts">update</a>(id, { ...params }) -> ConsentSettingUpdateResponse</code>
- <code title="delete /rest/v1/consent-settings/{id}">client.consentSettings.<a href="./src/resources/consent-settings.ts">delete</a>(id) -> ConsentSettingDeleteResponse</code>
- <code title="get /rest/v1/consent-settings/{id}/analytics">client.consentSettings.<a href="./src/resources/consent-settings.ts">analytics</a>(id, { ...params }) -> ConsentSettingAnalyticsResponse</code>
- <code title="get /rest/v1/consent-settings/analytics-overview">client.consentSettings.<a href="./src/resources/consent-settings.ts">overview</a>({ ...params }) -> ConsentSettingOverviewResponse</code>
- <code title="get /rest/v1/consent-settings/{id}/analytics-monthly">client.consentSettings.<a href="./src/resources/consent-settings.ts">analyticsMonthly</a>(id, { ...params }) -> ConsentSettingAnalyticsMonthlyResponse</code>
- <code title="get /rest/v1/consent-settings/analytics-capabilities">client.consentSettings.<a href="./src/resources/consent-settings.ts">analyticsCapabilities</a>({ ...params }) -> ConsentSettingAnalyticsCapabilitiesResponse</code>
- <code title="get /rest/v1/consent-settings/{id}/page-analysis">client.consentSettings.<a href="./src/resources/consent-settings.ts">pageAnalysis</a>(id, { ...params }) -> ConsentSettingPageAnalysisResponse</code>
- <code title="get /rest/v1/consent-settings/{id}/analytics-by-region">client.consentSettings.<a href="./src/resources/consent-settings.ts">analyticsByRegion</a>(id, { ...params }) -> ConsentSettingAnalyticsByRegionResponse</code>

# ConversionJourneySummaries

Types:

- <code><a href="./src/resources/conversion-journey-summaries.ts">ConversionJourneySummaryListResponse</a></code>
- <code><a href="./src/resources/conversion-journey-summaries.ts">ConversionJourneySummaryCreateResponse</a></code>
- <code><a href="./src/resources/conversion-journey-summaries.ts">ConversionJourneySummaryRetrieveResponse</a></code>
- <code><a href="./src/resources/conversion-journey-summaries.ts">ConversionJourneySummaryUpdateResponse</a></code>
- <code><a href="./src/resources/conversion-journey-summaries.ts">ConversionJourneySummaryDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/conversion-journey-summaries">client.conversionJourneySummaries.<a href="./src/resources/conversion-journey-summaries.ts">list</a>({ ...params }) -> ConversionJourneySummaryListResponsesCursor</code>
- <code title="post /rest/v1/conversion-journey-summaries">client.conversionJourneySummaries.<a href="./src/resources/conversion-journey-summaries.ts">create</a>({ ...params }) -> ConversionJourneySummaryCreateResponse</code>
- <code title="get /rest/v1/conversion-journey-summaries/{id}">client.conversionJourneySummaries.<a href="./src/resources/conversion-journey-summaries.ts">retrieve</a>(id) -> ConversionJourneySummaryRetrieveResponse</code>
- <code title="patch /rest/v1/conversion-journey-summaries/{id}">client.conversionJourneySummaries.<a href="./src/resources/conversion-journey-summaries.ts">update</a>(id, { ...params }) -> ConversionJourneySummaryUpdateResponse</code>
- <code title="delete /rest/v1/conversion-journey-summaries/{id}">client.conversionJourneySummaries.<a href="./src/resources/conversion-journey-summaries.ts">delete</a>(id) -> ConversionJourneySummaryDeleteResponse</code>

# DataGovernance

Types:

- <code><a href="./src/resources/data-governance.ts">DataGovernanceListResponse</a></code>
- <code><a href="./src/resources/data-governance.ts">DataGovernanceCreateResponse</a></code>
- <code><a href="./src/resources/data-governance.ts">DataGovernanceRetrieveResponse</a></code>
- <code><a href="./src/resources/data-governance.ts">DataGovernanceUpdateResponse</a></code>
- <code><a href="./src/resources/data-governance.ts">DataGovernanceDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/data-governance">client.dataGovernance.<a href="./src/resources/data-governance.ts">list</a>({ ...params }) -> DataGovernanceListResponsesCursor</code>
- <code title="post /rest/v1/data-governance">client.dataGovernance.<a href="./src/resources/data-governance.ts">create</a>({ ...params }) -> DataGovernanceCreateResponse</code>
- <code title="get /rest/v1/data-governance/{id}">client.dataGovernance.<a href="./src/resources/data-governance.ts">retrieve</a>(id) -> DataGovernanceRetrieveResponse</code>
- <code title="patch /rest/v1/data-governance/{id}">client.dataGovernance.<a href="./src/resources/data-governance.ts">update</a>(id, { ...params }) -> DataGovernanceUpdateResponse</code>
- <code title="delete /rest/v1/data-governance/{id}">client.dataGovernance.<a href="./src/resources/data-governance.ts">delete</a>(id) -> DataGovernanceDeleteResponse</code>

# DefaultMappings

Types:

- <code><a href="./src/resources/default-mappings.ts">DefaultMappingListResponse</a></code>
- <code><a href="./src/resources/default-mappings.ts">DefaultMappingRetrieveResponse</a></code>
- <code><a href="./src/resources/default-mappings.ts">DefaultMappingReplaceResponse</a></code>

Methods:

- <code title="get /rest/v1/default-mappings">client.defaultMappings.<a href="./src/resources/default-mappings.ts">list</a>() -> DefaultMappingListResponse</code>
- <code title="get /rest/v1/default-mappings/{id}">client.defaultMappings.<a href="./src/resources/default-mappings.ts">retrieve</a>(id) -> DefaultMappingRetrieveResponse</code>
- <code title="put /rest/v1/default-mappings/{id}">client.defaultMappings.<a href="./src/resources/default-mappings.ts">replace</a>(id, { ...params }) -> DefaultMappingReplaceResponse</code>

# Destinations

Types:

- <code><a href="./src/resources/destinations.ts">DestinationListResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationCreateResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationRetrieveResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationUpdateResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationDeleteResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationCloneResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationTypesResponse</a></code>
- <code><a href="./src/resources/destinations.ts">DestinationHealthResponse</a></code>

Methods:

- <code title="get /rest/v1/destinations">client.destinations.<a href="./src/resources/destinations.ts">list</a>({ ...params }) -> DestinationListResponsesCursor</code>
- <code title="post /rest/v1/destinations">client.destinations.<a href="./src/resources/destinations.ts">create</a>({ ...params }) -> DestinationCreateResponse</code>
- <code title="get /rest/v1/destinations/{id}">client.destinations.<a href="./src/resources/destinations.ts">retrieve</a>(id) -> DestinationRetrieveResponse</code>
- <code title="patch /rest/v1/destinations/{id}">client.destinations.<a href="./src/resources/destinations.ts">update</a>(id, { ...params }) -> DestinationUpdateResponse</code>
- <code title="delete /rest/v1/destinations/{id}">client.destinations.<a href="./src/resources/destinations.ts">delete</a>(id) -> DestinationDeleteResponse</code>
- <code title="post /rest/v1/destinations/{id}/clone">client.destinations.<a href="./src/resources/destinations.ts">clone</a>(id, { ...params }) -> DestinationCloneResponse</code>
- <code title="get /rest/v1/destinations/types">client.destinations.<a href="./src/resources/destinations.ts">types</a>() -> DestinationTypesResponse</code>
- <code title="get /rest/v1/destinations/{id}/health">client.destinations.<a href="./src/resources/destinations.ts">health</a>(id) -> DestinationHealthResponse</code>

# ExperimentSettings

Types:

- <code><a href="./src/resources/experiment-settings.ts">ExperimentSettingListResponse</a></code>
- <code><a href="./src/resources/experiment-settings.ts">ExperimentSettingCreateResponse</a></code>
- <code><a href="./src/resources/experiment-settings.ts">ExperimentSettingRetrieveResponse</a></code>
- <code><a href="./src/resources/experiment-settings.ts">ExperimentSettingUpdateResponse</a></code>
- <code><a href="./src/resources/experiment-settings.ts">ExperimentSettingDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/experiment-settings">client.experimentSettings.<a href="./src/resources/experiment-settings.ts">list</a>() -> ExperimentSettingListResponse</code>
- <code title="post /rest/v1/experiment-settings">client.experimentSettings.<a href="./src/resources/experiment-settings.ts">create</a>({ ...params }) -> ExperimentSettingCreateResponse</code>
- <code title="get /rest/v1/experiment-settings/{id}">client.experimentSettings.<a href="./src/resources/experiment-settings.ts">retrieve</a>(id) -> ExperimentSettingRetrieveResponse</code>
- <code title="patch /rest/v1/experiment-settings/{id}">client.experimentSettings.<a href="./src/resources/experiment-settings.ts">update</a>(id, { ...params }) -> ExperimentSettingUpdateResponse</code>
- <code title="delete /rest/v1/experiment-settings/{id}">client.experimentSettings.<a href="./src/resources/experiment-settings.ts">delete</a>(id) -> ExperimentSettingDeleteResponse</code>

# ExperimentVariants

Types:

- <code><a href="./src/resources/experiment-variants.ts">ExperimentVariantListResponse</a></code>
- <code><a href="./src/resources/experiment-variants.ts">ExperimentVariantCreateResponse</a></code>
- <code><a href="./src/resources/experiment-variants.ts">ExperimentVariantRetrieveResponse</a></code>
- <code><a href="./src/resources/experiment-variants.ts">ExperimentVariantUpdateResponse</a></code>
- <code><a href="./src/resources/experiment-variants.ts">ExperimentVariantDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/experiment-variants">client.experimentVariants.<a href="./src/resources/experiment-variants.ts">list</a>({ ...params }) -> ExperimentVariantListResponsesCursor</code>
- <code title="post /rest/v1/experiment-variants">client.experimentVariants.<a href="./src/resources/experiment-variants.ts">create</a>({ ...params }) -> ExperimentVariantCreateResponse</code>
- <code title="get /rest/v1/experiment-variants/{id}">client.experimentVariants.<a href="./src/resources/experiment-variants.ts">retrieve</a>(id) -> ExperimentVariantRetrieveResponse</code>
- <code title="patch /rest/v1/experiment-variants/{id}">client.experimentVariants.<a href="./src/resources/experiment-variants.ts">update</a>(id, { ...params }) -> ExperimentVariantUpdateResponse</code>
- <code title="delete /rest/v1/experiment-variants/{id}">client.experimentVariants.<a href="./src/resources/experiment-variants.ts">delete</a>(id) -> ExperimentVariantDeleteResponse</code>

# Experiments

Types:

- <code><a href="./src/resources/experiments.ts">ExperimentListResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentCreateResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentRetrieveResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentUpdateResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentDeleteResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentDuplicateResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentStartResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentArchiveResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentUnarchiveResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentStopResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentRolloutResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentEndRolloutResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentWinnerResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentPauseResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentResumeResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentResultsResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentAnalysisResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentHealthResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentResultsTimeSeriesResponse</a></code>
- <code><a href="./src/resources/experiments.ts">ExperimentSessionReplaysResponse</a></code>

Methods:

- <code title="get /rest/v1/experiments">client.experiments.<a href="./src/resources/experiments.ts">list</a>({ ...params }) -> ExperimentListResponsesCursor</code>
- <code title="post /rest/v1/experiments">client.experiments.<a href="./src/resources/experiments.ts">create</a>({ ...params }) -> ExperimentCreateResponse</code>
- <code title="get /rest/v1/experiments/{id}">client.experiments.<a href="./src/resources/experiments.ts">retrieve</a>(id) -> ExperimentRetrieveResponse</code>
- <code title="patch /rest/v1/experiments/{id}">client.experiments.<a href="./src/resources/experiments.ts">update</a>(id, { ...params }) -> ExperimentUpdateResponse</code>
- <code title="delete /rest/v1/experiments/{id}">client.experiments.<a href="./src/resources/experiments.ts">delete</a>(id) -> ExperimentDeleteResponse</code>
- <code title="post /rest/v1/experiments/{id}/duplicate">client.experiments.<a href="./src/resources/experiments.ts">duplicate</a>(id) -> ExperimentDuplicateResponse</code>
- <code title="post /rest/v1/experiments/{id}/start">client.experiments.<a href="./src/resources/experiments.ts">start</a>(id, { ...params }) -> ExperimentStartResponse</code>
- <code title="post /rest/v1/experiments/{id}/archive">client.experiments.<a href="./src/resources/experiments.ts">archive</a>(id) -> ExperimentArchiveResponse</code>
- <code title="post /rest/v1/experiments/{id}/unarchive">client.experiments.<a href="./src/resources/experiments.ts">unarchive</a>(id) -> ExperimentUnarchiveResponse</code>
- <code title="post /rest/v1/experiments/{id}/stop">client.experiments.<a href="./src/resources/experiments.ts">stop</a>(id, { ...params }) -> ExperimentStopResponse</code>
- <code title="post /rest/v1/experiments/{id}/rollout">client.experiments.<a href="./src/resources/experiments.ts">rollout</a>(id, { ...params }) -> ExperimentRolloutResponse</code>
- <code title="post /rest/v1/experiments/{id}/end-rollout">client.experiments.<a href="./src/resources/experiments.ts">endRollout</a>(id) -> ExperimentEndRolloutResponse</code>
- <code title="post /rest/v1/experiments/{id}/winner">client.experiments.<a href="./src/resources/experiments.ts">winner</a>(id, { ...params }) -> ExperimentWinnerResponse</code>
- <code title="post /rest/v1/experiments/{id}/pause">client.experiments.<a href="./src/resources/experiments.ts">pause</a>(id, { ...params }) -> ExperimentPauseResponse</code>
- <code title="post /rest/v1/experiments/{id}/resume">client.experiments.<a href="./src/resources/experiments.ts">resume</a>(id, { ...params }) -> ExperimentResumeResponse</code>
- <code title="get /rest/v1/experiments/{id}/results">client.experiments.<a href="./src/resources/experiments.ts">results</a>(id, { ...params }) -> ExperimentResultsResponse</code>
- <code title="get /rest/v1/experiments/{id}/analysis">client.experiments.<a href="./src/resources/experiments.ts">analysis</a>(id, { ...params }) -> ExperimentAnalysisResponse</code>
- <code title="get /rest/v1/experiments/{id}/health">client.experiments.<a href="./src/resources/experiments.ts">health</a>(id) -> ExperimentHealthResponse</code>
- <code title="get /rest/v1/experiments/{id}/results-time-series">client.experiments.<a href="./src/resources/experiments.ts">resultsTimeSeries</a>(id, { ...params }) -> ExperimentResultsTimeSeriesResponse</code>
- <code title="get /rest/v1/experiments/{id}/session-replays">client.experiments.<a href="./src/resources/experiments.ts">sessionReplays</a>(id, { ...params }) -> ExperimentSessionReplaysResponse</code>

# Funnels

Types:

- <code><a href="./src/resources/funnels.ts">FunnelListResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelCreateResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelRetrieveResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelUpdateResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelDeleteResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelDuplicateResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelResultsResponse</a></code>
- <code><a href="./src/resources/funnels.ts">FunnelPreviewResponse</a></code>

Methods:

- <code title="get /rest/v1/funnels">client.funnels.<a href="./src/resources/funnels.ts">list</a>() -> FunnelListResponse</code>
- <code title="post /rest/v1/funnels">client.funnels.<a href="./src/resources/funnels.ts">create</a>({ ...params }) -> FunnelCreateResponse</code>
- <code title="get /rest/v1/funnels/{id}">client.funnels.<a href="./src/resources/funnels.ts">retrieve</a>(id) -> FunnelRetrieveResponse</code>
- <code title="patch /rest/v1/funnels/{id}">client.funnels.<a href="./src/resources/funnels.ts">update</a>(id, { ...params }) -> FunnelUpdateResponse</code>
- <code title="delete /rest/v1/funnels/{id}">client.funnels.<a href="./src/resources/funnels.ts">delete</a>(id) -> FunnelDeleteResponse</code>
- <code title="post /rest/v1/funnels/{id}/duplicate">client.funnels.<a href="./src/resources/funnels.ts">duplicate</a>(id) -> FunnelDuplicateResponse</code>
- <code title="get /rest/v1/funnels/{id}/results">client.funnels.<a href="./src/resources/funnels.ts">results</a>(id, { ...params }) -> FunnelResultsResponse</code>
- <code title="get /rest/v1/funnels/preview">client.funnels.<a href="./src/resources/funnels.ts">preview</a>({ ...params }) -> FunnelPreviewResponse</code>

# HeatmapPages

Types:

- <code><a href="./src/resources/heatmap-pages.ts">HeatmapPageListResponse</a></code>
- <code><a href="./src/resources/heatmap-pages.ts">HeatmapPageSummaryResponse</a></code>

Methods:

- <code title="get /rest/v1/heatmap-pages">client.heatmapPages.<a href="./src/resources/heatmap-pages.ts">list</a>({ ...params }) -> HeatmapPageListResponsesCursor</code>
- <code title="get /rest/v1/heatmap-pages/summary">client.heatmapPages.<a href="./src/resources/heatmap-pages.ts">summary</a>({ ...params }) -> HeatmapPageSummaryResponse</code>

# Locations

Types:

- <code><a href="./src/resources/locations.ts">LocationListResponse</a></code>
- <code><a href="./src/resources/locations.ts">LocationCreateResponse</a></code>
- <code><a href="./src/resources/locations.ts">LocationRetrieveResponse</a></code>
- <code><a href="./src/resources/locations.ts">LocationUpdateResponse</a></code>
- <code><a href="./src/resources/locations.ts">LocationEmbedCodeResponse</a></code>

Methods:

- <code title="get /rest/v1/locations">client.locations.<a href="./src/resources/locations.ts">list</a>({ ...params }) -> LocationListResponse</code>
- <code title="post /rest/v1/locations">client.locations.<a href="./src/resources/locations.ts">create</a>({ ...params }) -> LocationCreateResponse</code>
- <code title="get /rest/v1/locations/{id}">client.locations.<a href="./src/resources/locations.ts">retrieve</a>(id) -> LocationRetrieveResponse</code>
- <code title="patch /rest/v1/locations/{id}">client.locations.<a href="./src/resources/locations.ts">update</a>(id, { ...params }) -> LocationUpdateResponse</code>
- <code title="get /rest/v1/locations/{id}/embed-code">client.locations.<a href="./src/resources/locations.ts">embedCode</a>(id, { ...params }) -> LocationEmbedCodeResponse</code>

# Mappings

Types:

- <code><a href="./src/resources/mappings.ts">MappingListResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingCreateResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingRetrieveResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingUpdateResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingDeleteResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingRenamePreviewResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingRenameResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingReorderResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingTemplatesResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingDefaultVariablesResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingCustomVariablesResponse</a></code>
- <code><a href="./src/resources/mappings.ts">MappingModificationsResponse</a></code>

Methods:

- <code title="get /rest/v1/mappings">client.mappings.<a href="./src/resources/mappings.ts">list</a>({ ...params }) -> MappingListResponsesCursor</code>
- <code title="post /rest/v1/mappings">client.mappings.<a href="./src/resources/mappings.ts">create</a>({ ...params }) -> MappingCreateResponse</code>
- <code title="get /rest/v1/mappings/{id}">client.mappings.<a href="./src/resources/mappings.ts">retrieve</a>(id) -> MappingRetrieveResponse</code>
- <code title="patch /rest/v1/mappings/{id}">client.mappings.<a href="./src/resources/mappings.ts">update</a>(id, { ...params }) -> MappingUpdateResponse</code>
- <code title="delete /rest/v1/mappings/{id}">client.mappings.<a href="./src/resources/mappings.ts">delete</a>(id) -> MappingDeleteResponse</code>
- <code title="get /rest/v1/mappings/rename-preview">client.mappings.<a href="./src/resources/mappings.ts">renamePreview</a>({ ...params }) -> MappingRenamePreviewResponse</code>
- <code title="put /rest/v1/mappings/rename">client.mappings.<a href="./src/resources/mappings.ts">rename</a>({ ...params }) -> MappingRenameResponse | null</code>
- <code title="post /rest/v1/mappings/reorder">client.mappings.<a href="./src/resources/mappings.ts">reorder</a>({ ...params }) -> MappingReorderResponse</code>
- <code title="get /rest/v1/mappings/templates">client.mappings.<a href="./src/resources/mappings.ts">templates</a>({ ...params }) -> MappingTemplatesResponse</code>
- <code title="get /rest/v1/mappings/default-variables">client.mappings.<a href="./src/resources/mappings.ts">defaultVariables</a>() -> MappingDefaultVariablesResponse</code>
- <code title="get /rest/v1/mappings/custom-variables">client.mappings.<a href="./src/resources/mappings.ts">customVariables</a>() -> MappingCustomVariablesResponse</code>
- <code title="get /rest/v1/mappings/modifications">client.mappings.<a href="./src/resources/mappings.ts">modifications</a>() -> MappingModificationsResponse</code>

# ReplaySettings

Types:

- <code><a href="./src/resources/replay-settings.ts">ReplaySettingListResponse</a></code>
- <code><a href="./src/resources/replay-settings.ts">ReplaySettingCreateResponse</a></code>
- <code><a href="./src/resources/replay-settings.ts">ReplaySettingRetrieveResponse</a></code>
- <code><a href="./src/resources/replay-settings.ts">ReplaySettingUpdateResponse</a></code>
- <code><a href="./src/resources/replay-settings.ts">ReplaySettingDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/replay-settings">client.replaySettings.<a href="./src/resources/replay-settings.ts">list</a>({ ...params }) -> ReplaySettingListResponsesCursor</code>
- <code title="post /rest/v1/replay-settings">client.replaySettings.<a href="./src/resources/replay-settings.ts">create</a>({ ...params }) -> ReplaySettingCreateResponse</code>
- <code title="get /rest/v1/replay-settings/{id}">client.replaySettings.<a href="./src/resources/replay-settings.ts">retrieve</a>(id) -> ReplaySettingRetrieveResponse | null</code>
- <code title="patch /rest/v1/replay-settings/{id}">client.replaySettings.<a href="./src/resources/replay-settings.ts">update</a>(id, { ...params }) -> ReplaySettingUpdateResponse</code>
- <code title="delete /rest/v1/replay-settings/{id}">client.replaySettings.<a href="./src/resources/replay-settings.ts">delete</a>(id) -> ReplaySettingDeleteResponse</code>

# SessionReplays

Types:

- <code><a href="./src/resources/session-replays.ts">SessionReplayListResponse</a></code>
- <code><a href="./src/resources/session-replays.ts">SessionReplayOverviewResponse</a></code>

Methods:

- <code title="get /rest/v1/session-replays">client.sessionReplays.<a href="./src/resources/session-replays.ts">list</a>({ ...params }) -> SessionReplayListResponse</code>
- <code title="get /rest/v1/session-replays/overview">client.sessionReplays.<a href="./src/resources/session-replays.ts">overview</a>({ ...params }) -> SessionReplayOverviewResponse</code>

# ShortLinks

Types:

- <code><a href="./src/resources/short-links.ts">ShortLinkListResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkCreateResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkRetrieveResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkUpdateResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkDeleteResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkBatchResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkCloneResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkCampaignResultsResponse</a></code>
- <code><a href="./src/resources/short-links.ts">ShortLinkResultsResponse</a></code>

Methods:

- <code title="get /rest/v1/short-links">client.shortLinks.<a href="./src/resources/short-links.ts">list</a>({ ...params }) -> ShortLinkListResponsesCursor</code>
- <code title="post /rest/v1/short-links">client.shortLinks.<a href="./src/resources/short-links.ts">create</a>({ ...params }) -> ShortLinkCreateResponse</code>
- <code title="get /rest/v1/short-links/{id}">client.shortLinks.<a href="./src/resources/short-links.ts">retrieve</a>(id) -> ShortLinkRetrieveResponse</code>
- <code title="patch /rest/v1/short-links/{id}">client.shortLinks.<a href="./src/resources/short-links.ts">update</a>(id, { ...params }) -> ShortLinkUpdateResponse</code>
- <code title="delete /rest/v1/short-links/{id}">client.shortLinks.<a href="./src/resources/short-links.ts">delete</a>(id) -> ShortLinkDeleteResponse</code>
- <code title="post /rest/v1/short-links/batch">client.shortLinks.<a href="./src/resources/short-links.ts">batch</a>({ ...params }) -> ShortLinkBatchResponse</code>
- <code title="post /rest/v1/short-links/{id}/clone">client.shortLinks.<a href="./src/resources/short-links.ts">clone</a>(id) -> ShortLinkCloneResponse</code>
- <code title="get /rest/v1/short-links/campaign-results">client.shortLinks.<a href="./src/resources/short-links.ts">campaignResults</a>({ ...params }) -> ShortLinkCampaignResultsResponse</code>
- <code title="get /rest/v1/short-links/{id}/results">client.shortLinks.<a href="./src/resources/short-links.ts">results</a>(id, { ...params }) -> ShortLinkResultsResponse</code>

# Sources

Types:

- <code><a href="./src/resources/sources.ts">SourceListResponse</a></code>
- <code><a href="./src/resources/sources.ts">SourceCreateResponse</a></code>
- <code><a href="./src/resources/sources.ts">SourceRetrieveResponse</a></code>
- <code><a href="./src/resources/sources.ts">SourceUpdateResponse</a></code>
- <code><a href="./src/resources/sources.ts">SourceDeleteResponse</a></code>
- <code><a href="./src/resources/sources.ts">SourceTokensResponse</a></code>

Methods:

- <code title="get /rest/v1/sources">client.sources.<a href="./src/resources/sources.ts">list</a>({ ...params }) -> SourceListResponsesCursor</code>
- <code title="post /rest/v1/sources">client.sources.<a href="./src/resources/sources.ts">create</a>({ ...params }) -> SourceCreateResponse</code>
- <code title="get /rest/v1/sources/{id}">client.sources.<a href="./src/resources/sources.ts">retrieve</a>(id) -> SourceRetrieveResponse</code>
- <code title="patch /rest/v1/sources/{id}">client.sources.<a href="./src/resources/sources.ts">update</a>(id, { ...params }) -> SourceUpdateResponse</code>
- <code title="delete /rest/v1/sources/{id}">client.sources.<a href="./src/resources/sources.ts">delete</a>(id) -> SourceDeleteResponse</code>
- <code title="get /rest/v1/sources/{id}/tokens">client.sources.<a href="./src/resources/sources.ts">tokens</a>(id, { ...params }) -> SourceTokensResponse</code>

# TagManagers

Types:

- <code><a href="./src/resources/tag-managers.ts">TagManagerInstallSnippetResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerPreviewResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerListResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerCreateResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerRetrieveResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerUpdateResponse</a></code>
- <code><a href="./src/resources/tag-managers.ts">TagManagerDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/tag-managers/{id}/install-snippet">client.tagManagers.<a href="./src/resources/tag-managers.ts">installSnippet</a>(id) -> TagManagerInstallSnippetResponse</code>
- <code title="post /rest/v1/tag-managers/{id}/preview">client.tagManagers.<a href="./src/resources/tag-managers.ts">preview</a>(id, { ...params }) -> TagManagerPreviewResponse</code>
- <code title="get /rest/v1/tag-managers">client.tagManagers.<a href="./src/resources/tag-managers.ts">list</a>() -> TagManagerListResponse</code>
- <code title="post /rest/v1/tag-managers">client.tagManagers.<a href="./src/resources/tag-managers.ts">create</a>({ ...params }) -> TagManagerCreateResponse</code>
- <code title="get /rest/v1/tag-managers/{id}">client.tagManagers.<a href="./src/resources/tag-managers.ts">retrieve</a>(id) -> TagManagerRetrieveResponse</code>
- <code title="patch /rest/v1/tag-managers/{id}">client.tagManagers.<a href="./src/resources/tag-managers.ts">update</a>(id, { ...params }) -> TagManagerUpdateResponse</code>
- <code title="delete /rest/v1/tag-managers/{id}">client.tagManagers.<a href="./src/resources/tag-managers.ts">delete</a>(id) -> TagManagerDeleteResponse</code>

# TagManagerTags

Types:

- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagListResponse</a></code>
- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagCreateResponse</a></code>
- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagRetrieveResponse</a></code>
- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagUpdateResponse</a></code>
- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagDeleteResponse</a></code>
- <code><a href="./src/resources/tag-manager-tags.ts">TagManagerTagTypesResponse</a></code>

Methods:

- <code title="get /rest/v1/tag-manager-tags">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">list</a>({ ...params }) -> TagManagerTagListResponsesCursor</code>
- <code title="post /rest/v1/tag-manager-tags">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">create</a>({ ...params }) -> TagManagerTagCreateResponse</code>
- <code title="get /rest/v1/tag-manager-tags/{id}">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">retrieve</a>(id) -> TagManagerTagRetrieveResponse</code>
- <code title="patch /rest/v1/tag-manager-tags/{id}">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">update</a>(id, { ...params }) -> TagManagerTagUpdateResponse</code>
- <code title="delete /rest/v1/tag-manager-tags/{id}">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">delete</a>(id) -> TagManagerTagDeleteResponse</code>
- <code title="get /rest/v1/tag-manager-tags/types">client.tagManagerTags.<a href="./src/resources/tag-manager-tags.ts">types</a>() -> TagManagerTagTypesResponse</code>

# TagManagerTriggers

Types:

- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerListResponse</a></code>
- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerCreateResponse</a></code>
- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerRetrieveResponse</a></code>
- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerUpdateResponse</a></code>
- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerDeleteResponse</a></code>
- <code><a href="./src/resources/tag-manager-triggers.ts">TagManagerTriggerTypesResponse</a></code>

Methods:

- <code title="get /rest/v1/tag-manager-triggers">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">list</a>({ ...params }) -> TagManagerTriggerListResponsesCursor</code>
- <code title="post /rest/v1/tag-manager-triggers">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">create</a>({ ...params }) -> TagManagerTriggerCreateResponse</code>
- <code title="get /rest/v1/tag-manager-triggers/{id}">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">retrieve</a>(id) -> TagManagerTriggerRetrieveResponse</code>
- <code title="patch /rest/v1/tag-manager-triggers/{id}">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">update</a>(id, { ...params }) -> TagManagerTriggerUpdateResponse</code>
- <code title="delete /rest/v1/tag-manager-triggers/{id}">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">delete</a>(id) -> TagManagerTriggerDeleteResponse</code>
- <code title="get /rest/v1/tag-manager-triggers/types">client.tagManagerTriggers.<a href="./src/resources/tag-manager-triggers.ts">types</a>() -> TagManagerTriggerTypesResponse</code>

# TagManagerVariables

Types:

- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableListResponse</a></code>
- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableCreateResponse</a></code>
- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableRetrieveResponse</a></code>
- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableUpdateResponse</a></code>
- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableDeleteResponse</a></code>
- <code><a href="./src/resources/tag-manager-variables.ts">TagManagerVariableTypesResponse</a></code>

Methods:

- <code title="get /rest/v1/tag-manager-variables">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">list</a>({ ...params }) -> TagManagerVariableListResponsesCursor</code>
- <code title="post /rest/v1/tag-manager-variables">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">create</a>({ ...params }) -> TagManagerVariableCreateResponse</code>
- <code title="get /rest/v1/tag-manager-variables/{id}">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">retrieve</a>(id) -> TagManagerVariableRetrieveResponse</code>
- <code title="patch /rest/v1/tag-manager-variables/{id}">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">update</a>(id, { ...params }) -> TagManagerVariableUpdateResponse</code>
- <code title="delete /rest/v1/tag-manager-variables/{id}">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">delete</a>(id) -> TagManagerVariableDeleteResponse</code>
- <code title="get /rest/v1/tag-manager-variables/types">client.tagManagerVariables.<a href="./src/resources/tag-manager-variables.ts">types</a>() -> TagManagerVariableTypesResponse</code>

# TagManagerFolders

Types:

- <code><a href="./src/resources/tag-manager-folders.ts">TagManagerFolderListResponse</a></code>
- <code><a href="./src/resources/tag-manager-folders.ts">TagManagerFolderCreateResponse</a></code>
- <code><a href="./src/resources/tag-manager-folders.ts">TagManagerFolderRetrieveResponse</a></code>
- <code><a href="./src/resources/tag-manager-folders.ts">TagManagerFolderUpdateResponse</a></code>
- <code><a href="./src/resources/tag-manager-folders.ts">TagManagerFolderDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/tag-manager-folders">client.tagManagerFolders.<a href="./src/resources/tag-manager-folders.ts">list</a>({ ...params }) -> TagManagerFolderListResponsesCursor</code>
- <code title="post /rest/v1/tag-manager-folders">client.tagManagerFolders.<a href="./src/resources/tag-manager-folders.ts">create</a>({ ...params }) -> TagManagerFolderCreateResponse</code>
- <code title="get /rest/v1/tag-manager-folders/{id}">client.tagManagerFolders.<a href="./src/resources/tag-manager-folders.ts">retrieve</a>(id) -> TagManagerFolderRetrieveResponse</code>
- <code title="patch /rest/v1/tag-manager-folders/{id}">client.tagManagerFolders.<a href="./src/resources/tag-manager-folders.ts">update</a>(id, { ...params }) -> TagManagerFolderUpdateResponse</code>
- <code title="delete /rest/v1/tag-manager-folders/{id}">client.tagManagerFolders.<a href="./src/resources/tag-manager-folders.ts">delete</a>(id) -> TagManagerFolderDeleteResponse</code>

# TagManagerAssetFolders

Types:

- <code><a href="./src/resources/tag-manager-asset-folders.ts">TagManagerAssetFolderCreateResponse</a></code>

Methods:

- <code title="post /rest/v1/tag-manager-asset-folders">client.tagManagerAssetFolders.<a href="./src/resources/tag-manager-asset-folders.ts">create</a>({ ...params }) -> TagManagerAssetFolderCreateResponse</code>

# TranslationWidgets

Types:

- <code><a href="./src/resources/translation-widgets.ts">TranslationWidgetListResponse</a></code>
- <code><a href="./src/resources/translation-widgets.ts">TranslationWidgetCreateResponse</a></code>
- <code><a href="./src/resources/translation-widgets.ts">TranslationWidgetRetrieveResponse</a></code>
- <code><a href="./src/resources/translation-widgets.ts">TranslationWidgetAnalyticsResponse</a></code>

Methods:

- <code title="get /rest/v1/translation-widgets">client.translationWidgets.<a href="./src/resources/translation-widgets.ts">list</a>() -> TranslationWidgetListResponse</code>
- <code title="post /rest/v1/translation-widgets">client.translationWidgets.<a href="./src/resources/translation-widgets.ts">create</a>({ ...params }) -> TranslationWidgetCreateResponse</code>
- <code title="get /rest/v1/translation-widgets/{id}">client.translationWidgets.<a href="./src/resources/translation-widgets.ts">retrieve</a>(id) -> TranslationWidgetRetrieveResponse</code>
- <code title="get /rest/v1/translation-widgets/{id}/analytics">client.translationWidgets.<a href="./src/resources/translation-widgets.ts">analytics</a>(id, { ...params }) -> TranslationWidgetAnalyticsResponse</code>

# Versions

Types:

- <code><a href="./src/resources/versions.ts">VersionListResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionCreateResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionRetrieveResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionUpdateResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionPublishResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionSnapshotResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionDiffResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionStatusResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionRevertResponse</a></code>
- <code><a href="./src/resources/versions.ts">VersionAbandonResponse</a></code>

Methods:

- <code title="get /rest/v1/versions">client.versions.<a href="./src/resources/versions.ts">list</a>({ ...params }) -> VersionListResponsesCursor</code>
- <code title="post /rest/v1/versions">client.versions.<a href="./src/resources/versions.ts">create</a>({ ...params }) -> VersionCreateResponse</code>
- <code title="get /rest/v1/versions/{id}">client.versions.<a href="./src/resources/versions.ts">retrieve</a>(id) -> VersionRetrieveResponse</code>
- <code title="patch /rest/v1/versions/{id}">client.versions.<a href="./src/resources/versions.ts">update</a>(id, { ...params }) -> VersionUpdateResponse</code>
- <code title="post /rest/v1/versions/{id}/publish">client.versions.<a href="./src/resources/versions.ts">publish</a>(id) -> VersionPublishResponse</code>
- <code title="get /rest/v1/versions/{id}/snapshot">client.versions.<a href="./src/resources/versions.ts">snapshot</a>(id) -> VersionSnapshotResponse</code>
- <code title="get /rest/v1/versions/{id}/diff">client.versions.<a href="./src/resources/versions.ts">diff</a>(id, { ...params }) -> VersionDiffResponse</code>
- <code title="get /rest/v1/versions/{id}/status">client.versions.<a href="./src/resources/versions.ts">status</a>(id, { ...params }) -> VersionStatusResponse</code>
- <code title="post /rest/v1/versions/{id}/revert">client.versions.<a href="./src/resources/versions.ts">revert</a>(id, { ...params }) -> VersionRevertResponse</code>
- <code title="post /rest/v1/versions/{id}/abandon">client.versions.<a href="./src/resources/versions.ts">abandon</a>(id) -> VersionAbandonResponse</code>

# Videos

Types:

- <code><a href="./src/resources/videos.ts">VideoListResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoCreateResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoRetrieveResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoUpdateResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoDeleteResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoUploadResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoTranscriptResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoUpdateTranscriptResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoRequestCaptionTranslationResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoCancelCaptionTranslationResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoAnalyticsResponse</a></code>
- <code><a href="./src/resources/videos.ts">VideoAnalyticsTimeseriesResponse</a></code>

Methods:

- <code title="get /rest/v1/videos">client.videos.<a href="./src/resources/videos.ts">list</a>({ ...params }) -> VideoListResponsesCursor</code>
- <code title="post /rest/v1/videos">client.videos.<a href="./src/resources/videos.ts">create</a>({ ...params }) -> VideoCreateResponse</code>
- <code title="get /rest/v1/videos/{id}">client.videos.<a href="./src/resources/videos.ts">retrieve</a>(id) -> VideoRetrieveResponse</code>
- <code title="patch /rest/v1/videos/{id}">client.videos.<a href="./src/resources/videos.ts">update</a>(id, { ...params }) -> VideoUpdateResponse</code>
- <code title="delete /rest/v1/videos/{id}">client.videos.<a href="./src/resources/videos.ts">delete</a>(id) -> VideoDeleteResponse</code>
- <code title="post /rest/v1/videos/{id}/upload">client.videos.<a href="./src/resources/videos.ts">upload</a>(id, { ...params }) -> VideoUploadResponse</code>
- <code title="get /rest/v1/videos/{id}/transcript">client.videos.<a href="./src/resources/videos.ts">transcript</a>(id, { ...params }) -> VideoTranscriptResponse</code>
- <code title="put /rest/v1/videos/{id}/transcript">client.videos.<a href="./src/resources/videos.ts">updateTranscript</a>(id, { ...params }) -> VideoUpdateTranscriptResponse</code>
- <code title="post /rest/v1/videos/{id}/translate">client.videos.<a href="./src/resources/videos.ts">requestCaptionTranslation</a>(id, { ...params }) -> VideoRequestCaptionTranslationResponse</code>
- <code title="post /rest/v1/videos/{id}/cancel-translation">client.videos.<a href="./src/resources/videos.ts">cancelCaptionTranslation</a>(id, { ...params }) -> VideoCancelCaptionTranslationResponse</code>
- <code title="get /rest/v1/videos/analytics">client.videos.<a href="./src/resources/videos.ts">analytics</a>({ ...params }) -> VideoAnalyticsResponse</code>
- <code title="get /rest/v1/videos/{id}/analytics">client.videos.<a href="./src/resources/videos.ts">analyticsTimeseries</a>(id, { ...params }) -> VideoAnalyticsTimeseriesResponse</code>

# VideoChannels

Types:

- <code><a href="./src/resources/video-channels.ts">VideoChannelListResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelCreateResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelRetrieveResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelUpdateResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelDeleteResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelMediaResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelAssignMediaResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelRemoveMediaResponse</a></code>
- <code><a href="./src/resources/video-channels.ts">VideoChannelReorderResponse</a></code>

Methods:

- <code title="get /rest/v1/video-channels">client.videoChannels.<a href="./src/resources/video-channels.ts">list</a>({ ...params }) -> VideoChannelListResponsesCursor</code>
- <code title="post /rest/v1/video-channels">client.videoChannels.<a href="./src/resources/video-channels.ts">create</a>({ ...params }) -> VideoChannelCreateResponse</code>
- <code title="get /rest/v1/video-channels/{id}">client.videoChannels.<a href="./src/resources/video-channels.ts">retrieve</a>(id) -> VideoChannelRetrieveResponse</code>
- <code title="patch /rest/v1/video-channels/{id}">client.videoChannels.<a href="./src/resources/video-channels.ts">update</a>(id, { ...params }) -> VideoChannelUpdateResponse</code>
- <code title="delete /rest/v1/video-channels/{id}">client.videoChannels.<a href="./src/resources/video-channels.ts">delete</a>(id) -> VideoChannelDeleteResponse</code>
- <code title="get /rest/v1/video-channels/{id}/media">client.videoChannels.<a href="./src/resources/video-channels.ts">media</a>(id) -> VideoChannelMediaResponse</code>
- <code title="post /rest/v1/video-channels/{id}/media">client.videoChannels.<a href="./src/resources/video-channels.ts">assignMedia</a>(id, { ...params }) -> VideoChannelAssignMediaResponse</code>
- <code title="delete /rest/v1/video-channels/{id}/media">client.videoChannels.<a href="./src/resources/video-channels.ts">removeMedia</a>(id, { ...params }) -> VideoChannelRemoveMediaResponse</code>
- <code title="post /rest/v1/video-channels/{id}/reorder">client.videoChannels.<a href="./src/resources/video-channels.ts">reorder</a>(id, { ...params }) -> VideoChannelReorderResponse</code>

# WebAnalytics

Types:

- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsOverviewInsightResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsOverviewResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsSourcesResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsPagesResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsLocationsResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsDevicesResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsCurrentVisitorsResponse</a></code>
- <code><a href="./src/resources/web-analytics.ts">WebAnalyticsPathExplorerResponse</a></code>

Methods:

- <code title="get /rest/v1/web-analytics/overview-insight">client.webAnalytics.<a href="./src/resources/web-analytics.ts">overviewInsight</a>({ ...params }) -> WebAnalyticsOverviewInsightResponse</code>
- <code title="get /rest/v1/web-analytics/overview">client.webAnalytics.<a href="./src/resources/web-analytics.ts">overview</a>({ ...params }) -> WebAnalyticsOverviewResponse</code>
- <code title="get /rest/v1/web-analytics/sources">client.webAnalytics.<a href="./src/resources/web-analytics.ts">sources</a>({ ...params }) -> WebAnalyticsSourcesResponse</code>
- <code title="get /rest/v1/web-analytics/pages">client.webAnalytics.<a href="./src/resources/web-analytics.ts">pages</a>({ ...params }) -> WebAnalyticsPagesResponse</code>
- <code title="get /rest/v1/web-analytics/locations">client.webAnalytics.<a href="./src/resources/web-analytics.ts">locations</a>({ ...params }) -> WebAnalyticsLocationsResponse</code>
- <code title="get /rest/v1/web-analytics/devices">client.webAnalytics.<a href="./src/resources/web-analytics.ts">devices</a>({ ...params }) -> WebAnalyticsDevicesResponse</code>
- <code title="get /rest/v1/web-analytics/current-visitors">client.webAnalytics.<a href="./src/resources/web-analytics.ts">currentVisitors</a>({ ...params }) -> WebAnalyticsCurrentVisitorsResponse</code>
- <code title="get /rest/v1/web-analytics/path-explorer">client.webAnalytics.<a href="./src/resources/web-analytics.ts">pathExplorer</a>({ ...params }) -> WebAnalyticsPathExplorerResponse</code>

# WebScannerRules

Types:

- <code><a href="./src/resources/web-scanner-rules.ts">WebScannerRuleListResponse</a></code>
- <code><a href="./src/resources/web-scanner-rules.ts">WebScannerRuleCreateResponse</a></code>
- <code><a href="./src/resources/web-scanner-rules.ts">WebScannerRuleRetrieveResponse</a></code>
- <code><a href="./src/resources/web-scanner-rules.ts">WebScannerRuleUpdateResponse</a></code>
- <code><a href="./src/resources/web-scanner-rules.ts">WebScannerRuleDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/web-scanner-rules">client.webScannerRules.<a href="./src/resources/web-scanner-rules.ts">list</a>({ ...params }) -> WebScannerRuleListResponse</code>
- <code title="post /rest/v1/web-scanner-rules">client.webScannerRules.<a href="./src/resources/web-scanner-rules.ts">create</a>({ ...params }) -> WebScannerRuleCreateResponse</code>
- <code title="get /rest/v1/web-scanner-rules/{id}">client.webScannerRules.<a href="./src/resources/web-scanner-rules.ts">retrieve</a>(id) -> WebScannerRuleRetrieveResponse</code>
- <code title="patch /rest/v1/web-scanner-rules/{id}">client.webScannerRules.<a href="./src/resources/web-scanner-rules.ts">update</a>(id, { ...params }) -> WebScannerRuleUpdateResponse</code>
- <code title="delete /rest/v1/web-scanner-rules/{id}">client.webScannerRules.<a href="./src/resources/web-scanner-rules.ts">delete</a>(id) -> WebScannerRuleDeleteResponse</code>

# WebScanners

Types:

- <code><a href="./src/resources/web-scanners.ts">WebScannerListResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerCreateResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerRetrieveResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerUpdateResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerDeleteResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerTriggerResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerAuthenticatedScanResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerTargetedScanResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerVerificationRunResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerVerificationRunsResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerRunsResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerFindingsResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerCookiesResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerSummaryResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerDecisionQueueResponse</a></code>
- <code><a href="./src/resources/web-scanners.ts">WebScannerResolveCoverageGapResponse</a></code>

Methods:

- <code title="get /rest/v1/web-scanners">client.webScanners.<a href="./src/resources/web-scanners.ts">list</a>() -> WebScannerListResponse</code>
- <code title="post /rest/v1/web-scanners">client.webScanners.<a href="./src/resources/web-scanners.ts">create</a>({ ...params }) -> WebScannerCreateResponse</code>
- <code title="get /rest/v1/web-scanners/{id}">client.webScanners.<a href="./src/resources/web-scanners.ts">retrieve</a>(id) -> WebScannerRetrieveResponse</code>
- <code title="patch /rest/v1/web-scanners/{id}">client.webScanners.<a href="./src/resources/web-scanners.ts">update</a>(id, { ...params }) -> WebScannerUpdateResponse</code>
- <code title="delete /rest/v1/web-scanners/{id}">client.webScanners.<a href="./src/resources/web-scanners.ts">delete</a>(id) -> WebScannerDeleteResponse</code>
- <code title="post /rest/v1/web-scanners/{id}/trigger">client.webScanners.<a href="./src/resources/web-scanners.ts">trigger</a>(id) -> WebScannerTriggerResponse</code>
- <code title="post /rest/v1/web-scanners/{id}/authenticated-scan">client.webScanners.<a href="./src/resources/web-scanners.ts">authenticatedScan</a>(id, { ...params }) -> WebScannerAuthenticatedScanResponse</code>
- <code title="post /rest/v1/web-scanners/{id}/targeted-scan">client.webScanners.<a href="./src/resources/web-scanners.ts">targetedScan</a>(id, { ...params }) -> WebScannerTargetedScanResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/verification-run">client.webScanners.<a href="./src/resources/web-scanners.ts">verificationRun</a>(id, { ...params }) -> WebScannerVerificationRunResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/verification-runs">client.webScanners.<a href="./src/resources/web-scanners.ts">verificationRuns</a>(id, { ...params }) -> WebScannerVerificationRunsResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/runs">client.webScanners.<a href="./src/resources/web-scanners.ts">runs</a>(id, { ...params }) -> WebScannerRunsResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/findings">client.webScanners.<a href="./src/resources/web-scanners.ts">findings</a>(id, { ...params }) -> WebScannerFindingsResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/cookies">client.webScanners.<a href="./src/resources/web-scanners.ts">cookies</a>(id, { ...params }) -> WebScannerCookiesResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/summary">client.webScanners.<a href="./src/resources/web-scanners.ts">summary</a>(id, { ...params }) -> WebScannerSummaryResponse</code>
- <code title="get /rest/v1/web-scanners/{id}/decision-queue">client.webScanners.<a href="./src/resources/web-scanners.ts">decisionQueue</a>(id, { ...params }) -> WebScannerDecisionQueueResponse</code>
- <code title="post /rest/v1/web-scanners/{id}/resolve-coverage-gap">client.webScanners.<a href="./src/resources/web-scanners.ts">resolveCoverageGap</a>(id, { ...params }) -> WebScannerResolveCoverageGapResponse</code>

# Me

Types:

- <code><a href="./src/resources/me.ts">MeRetrieveResponse</a></code>

Methods:

- <code title="get /rest/v1/me">client.me.<a href="./src/resources/me.ts">retrieve</a>() -> MeRetrieveResponse</code>

# PersonalizationProperties

Types:

- <code><a href="./src/resources/personalization-properties.ts">PersonalizationPropertyListResponse</a></code>
- <code><a href="./src/resources/personalization-properties.ts">PersonalizationPropertyCreateResponse</a></code>
- <code><a href="./src/resources/personalization-properties.ts">PersonalizationPropertyRetrieveResponse</a></code>
- <code><a href="./src/resources/personalization-properties.ts">PersonalizationPropertyUpdateResponse</a></code>
- <code><a href="./src/resources/personalization-properties.ts">PersonalizationPropertyDeleteResponse</a></code>

Methods:

- <code title="get /rest/v1/personalization-properties">client.personalizationProperties.<a href="./src/resources/personalization-properties.ts">list</a>({ ...params }) -> PersonalizationPropertyListResponsesCursor</code>
- <code title="post /rest/v1/personalization-properties">client.personalizationProperties.<a href="./src/resources/personalization-properties.ts">create</a>({ ...params }) -> PersonalizationPropertyCreateResponse</code>
- <code title="get /rest/v1/personalization-properties/{id}">client.personalizationProperties.<a href="./src/resources/personalization-properties.ts">retrieve</a>(id) -> PersonalizationPropertyRetrieveResponse</code>
- <code title="patch /rest/v1/personalization-properties/{id}">client.personalizationProperties.<a href="./src/resources/personalization-properties.ts">update</a>(id, { ...params }) -> PersonalizationPropertyUpdateResponse</code>
- <code title="delete /rest/v1/personalization-properties/{id}">client.personalizationProperties.<a href="./src/resources/personalization-properties.ts">delete</a>(id) -> PersonalizationPropertyDeleteResponse</code>

# Flags

Types:

- <code><a href="./src/resources/flags.ts">FlagListResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagCreateResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagRetrieveResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagUpdateResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagDeleteResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagStartResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagStopResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagArchiveResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagRolloutResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagResultsResponse</a></code>
- <code><a href="./src/resources/flags.ts">FlagEndRolloutResponse</a></code>

Methods:

- <code title="get /rest/v1/flags">client.flags.<a href="./src/resources/flags.ts">list</a>({ ...params }) -> FlagListResponsesCursor</code>
- <code title="post /rest/v1/flags">client.flags.<a href="./src/resources/flags.ts">create</a>({ ...params }) -> FlagCreateResponse</code>
- <code title="get /rest/v1/flags/{id}">client.flags.<a href="./src/resources/flags.ts">retrieve</a>(id) -> FlagRetrieveResponse</code>
- <code title="patch /rest/v1/flags/{id}">client.flags.<a href="./src/resources/flags.ts">update</a>(id, { ...params }) -> FlagUpdateResponse</code>
- <code title="delete /rest/v1/flags/{id}">client.flags.<a href="./src/resources/flags.ts">delete</a>(id) -> FlagDeleteResponse</code>
- <code title="post /rest/v1/flags/{id}/start">client.flags.<a href="./src/resources/flags.ts">start</a>(id) -> FlagStartResponse</code>
- <code title="post /rest/v1/flags/{id}/stop">client.flags.<a href="./src/resources/flags.ts">stop</a>(id) -> FlagStopResponse</code>
- <code title="post /rest/v1/flags/{id}/archive">client.flags.<a href="./src/resources/flags.ts">archive</a>(id) -> FlagArchiveResponse</code>
- <code title="post /rest/v1/flags/{id}/rollout">client.flags.<a href="./src/resources/flags.ts">rollout</a>(id, { ...params }) -> FlagRolloutResponse</code>
- <code title="get /rest/v1/flags/{id}/results">client.flags.<a href="./src/resources/flags.ts">results</a>(id, { ...params }) -> FlagResultsResponse</code>
- <code title="post /rest/v1/flags/{id}/end-rollout">client.flags.<a href="./src/resources/flags.ts">endRollout</a>(id) -> FlagEndRolloutResponse</code>

# CustomDomains

Types:

- <code><a href="./src/resources/custom-domains.ts">CustomDomainStatusResponse</a></code>
- <code><a href="./src/resources/custom-domains.ts">CustomDomainCreateResponse</a></code>
- <code><a href="./src/resources/custom-domains.ts">CustomDomainReplaceResponse</a></code>
- <code><a href="./src/resources/custom-domains.ts">CustomDomainReconcileCertificateResponse</a></code>

Methods:

- <code title="get /rest/v1/custom-domains/setup">client.customDomains.<a href="./src/resources/custom-domains.ts">status</a>() -> CustomDomainStatusResponse</code>
- <code title="post /rest/v1/custom-domains">client.customDomains.<a href="./src/resources/custom-domains.ts">create</a>() -> CustomDomainCreateResponse</code>
- <code title="put /rest/v1/custom-domains/{id}">client.customDomains.<a href="./src/resources/custom-domains.ts">replace</a>(id, { ...params }) -> CustomDomainReplaceResponse</code>
- <code title="post /rest/v1/custom-domains/{id}/certificate-validation">client.customDomains.<a href="./src/resources/custom-domains.ts">reconcileCertificate</a>(id) -> CustomDomainReconcileCertificateResponse</code>

# Folders

Types:

- <code><a href="./src/resources/folders.ts">FolderListResponse</a></code>
- <code><a href="./src/resources/folders.ts">FolderCreateResponse</a></code>
- <code><a href="./src/resources/folders.ts">FolderRetrieveResponse</a></code>
- <code><a href="./src/resources/folders.ts">FolderUpdateResponse</a></code>
- <code><a href="./src/resources/folders.ts">FolderDeleteResponse</a></code>
- <code><a href="./src/resources/folders.ts">FolderMoveResponse</a></code>

Methods:

- <code title="get /rest/v1/folders">client.folders.<a href="./src/resources/folders.ts">list</a>({ ...params }) -> FolderListResponsesCursor</code>
- <code title="post /rest/v1/folders">client.folders.<a href="./src/resources/folders.ts">create</a>({ ...params }) -> FolderCreateResponse</code>
- <code title="get /rest/v1/folders/{id}">client.folders.<a href="./src/resources/folders.ts">retrieve</a>(id) -> FolderRetrieveResponse</code>
- <code title="patch /rest/v1/folders/{id}">client.folders.<a href="./src/resources/folders.ts">update</a>(id, { ...params }) -> FolderUpdateResponse</code>
- <code title="delete /rest/v1/folders/{id}">client.folders.<a href="./src/resources/folders.ts">delete</a>(id) -> FolderDeleteResponse</code>
- <code title="post /rest/v1/folders/move">client.folders.<a href="./src/resources/folders.ts">move</a>({ ...params }) -> FolderMoveResponse</code>

# Analytics

Types:

- <code><a href="./src/resources/analytics.ts">AnalyticsQueryCatalogResponse</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsPropertySuggestionsResponse</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsReportingTimeZoneResponse</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsEventNamesResponse</a></code>
- <code><a href="./src/resources/analytics.ts">AnalyticsEventPropertyStatsResponse</a></code>

Methods:

- <code title="get /rest/v1/analytics/query-catalog">client.analytics.<a href="./src/resources/analytics.ts">queryCatalog</a>() -> AnalyticsQueryCatalogResponse</code>
- <code title="get /rest/v1/analytics/property-suggestions">client.analytics.<a href="./src/resources/analytics.ts">propertySuggestions</a>({ ...params }) -> AnalyticsPropertySuggestionsResponse</code>
- <code title="get /rest/v1/analytics/reporting-time-zone">client.analytics.<a href="./src/resources/analytics.ts">reportingTimeZone</a>() -> AnalyticsReportingTimeZoneResponse</code>
- <code title="get /rest/v1/analytics/event-names">client.analytics.<a href="./src/resources/analytics.ts">eventNames</a>() -> AnalyticsEventNamesResponse</code>
- <code title="get /rest/v1/analytics/event-property-stats">client.analytics.<a href="./src/resources/analytics.ts">eventPropertyStats</a>({ ...params }) -> AnalyticsEventPropertyStatsResponse</code>

# Dashboards

Types:

- <code><a href="./src/resources/dashboards.ts">DashboardListResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardCreateResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardRetrieveResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardUpdateResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardDeleteResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardDuplicateResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardPreviewResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardResultsResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardReplayTileResultResponse</a></code>
- <code><a href="./src/resources/dashboards.ts">DashboardReplayPreviewResponse</a></code>

Methods:

- <code title="get /rest/v1/dashboards">client.dashboards.<a href="./src/resources/dashboards.ts">list</a>({ ...params }) -> DashboardListResponsesCursor</code>
- <code title="post /rest/v1/dashboards">client.dashboards.<a href="./src/resources/dashboards.ts">create</a>({ ...params }) -> DashboardCreateResponse</code>
- <code title="get /rest/v1/dashboards/{id}">client.dashboards.<a href="./src/resources/dashboards.ts">retrieve</a>(id) -> DashboardRetrieveResponse</code>
- <code title="patch /rest/v1/dashboards/{id}">client.dashboards.<a href="./src/resources/dashboards.ts">update</a>(id, { ...params }) -> DashboardUpdateResponse</code>
- <code title="delete /rest/v1/dashboards/{id}">client.dashboards.<a href="./src/resources/dashboards.ts">delete</a>(id, { ...params }) -> DashboardDeleteResponse</code>
- <code title="post /rest/v1/dashboards/{id}/duplicate">client.dashboards.<a href="./src/resources/dashboards.ts">duplicate</a>(id, { ...params }) -> DashboardDuplicateResponse</code>
- <code title="get /rest/v1/dashboards/preview">client.dashboards.<a href="./src/resources/dashboards.ts">preview</a>({ ...params }) -> DashboardPreviewResponse</code>
- <code title="get /rest/v1/dashboards/{id}/tile-result">client.dashboards.<a href="./src/resources/dashboards.ts">results</a>(id, { ...params }) -> DashboardResultsResponse</code>
- <code title="get /rest/v1/dashboards/{id}/replay-tile-result">client.dashboards.<a href="./src/resources/dashboards.ts">replayTileResult</a>(id, { ...params }) -> DashboardReplayTileResultResponse</code>
- <code title="get /rest/v1/dashboards/replay-preview">client.dashboards.<a href="./src/resources/dashboards.ts">replayPreview</a>({ ...params }) -> DashboardReplayPreviewResponse</code>

# ReportBranding

Types:

- <code><a href="./src/resources/report-branding.ts">ReportBrandingRetrieveResponse</a></code>
- <code><a href="./src/resources/report-branding.ts">ReportBrandingReplaceResponse</a></code>
- <code><a href="./src/resources/report-branding.ts">ReportBrandingDeleteResponse</a></code>
- <code><a href="./src/resources/report-branding.ts">ReportBrandingUpdateResponse</a></code>

Methods:

- <code title="get /rest/v1/report-branding/logo">client.reportBranding.<a href="./src/resources/report-branding.ts">retrieve</a>({ ...params }) -> ReportBrandingRetrieveResponse</code>
- <code title="put /rest/v1/report-branding/logo">client.reportBranding.<a href="./src/resources/report-branding.ts">replace</a>({ ...params }) -> ReportBrandingReplaceResponse</code>
- <code title="delete /rest/v1/report-branding/logo">client.reportBranding.<a href="./src/resources/report-branding.ts">delete</a>() -> ReportBrandingDeleteResponse</code>
- <code title="patch /rest/v1/report-branding/colors">client.reportBranding.<a href="./src/resources/report-branding.ts">update</a>({ ...params }) -> ReportBrandingUpdateResponse</code>

# AttributionReports

Types:

- <code><a href="./src/resources/attribution-reports.ts">AttributionReportListResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportCreateResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportRetrieveResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportUpdateResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportDeleteResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportDuplicateResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportPreviewResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportVisitorsResponse</a></code>
- <code><a href="./src/resources/attribution-reports.ts">AttributionReportInsightsResponse</a></code>

Methods:

- <code title="get /rest/v1/attribution-reports">client.attributionReports.<a href="./src/resources/attribution-reports.ts">list</a>({ ...params }) -> AttributionReportListResponsesCursor</code>
- <code title="post /rest/v1/attribution-reports">client.attributionReports.<a href="./src/resources/attribution-reports.ts">create</a>({ ...params }) -> AttributionReportCreateResponse</code>
- <code title="get /rest/v1/attribution-reports/{id}">client.attributionReports.<a href="./src/resources/attribution-reports.ts">retrieve</a>(id) -> AttributionReportRetrieveResponse</code>
- <code title="patch /rest/v1/attribution-reports/{id}">client.attributionReports.<a href="./src/resources/attribution-reports.ts">update</a>(id, { ...params }) -> AttributionReportUpdateResponse</code>
- <code title="delete /rest/v1/attribution-reports/{id}">client.attributionReports.<a href="./src/resources/attribution-reports.ts">delete</a>(id, { ...params }) -> AttributionReportDeleteResponse</code>
- <code title="post /rest/v1/attribution-reports/{id}/duplicate">client.attributionReports.<a href="./src/resources/attribution-reports.ts">duplicate</a>(id, { ...params }) -> AttributionReportDuplicateResponse</code>
- <code title="get /rest/v1/attribution-reports/preview">client.attributionReports.<a href="./src/resources/attribution-reports.ts">preview</a>({ ...params }) -> AttributionReportPreviewResponse</code>
- <code title="get /rest/v1/attribution-reports/visitors">client.attributionReports.<a href="./src/resources/attribution-reports.ts">visitors</a>({ ...params }) -> AttributionReportVisitorsResponse</code>
- <code title="get /rest/v1/attribution-reports/insights">client.attributionReports.<a href="./src/resources/attribution-reports.ts">insights</a>({ ...params }) -> AttributionReportInsightsResponse</code>

# QueryEvents

Types:

- <code><a href="./src/resources/query-events.ts">QueryEventListResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventCapabilitiesResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventCatalogResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventPropertySuggestionsResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventEventNamesResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventOccurrenceResponse</a></code>
- <code><a href="./src/resources/query-events.ts">QueryEventExportResponse</a></code>

Methods:

- <code title="get /rest/v1/query-events">client.queryEvents.<a href="./src/resources/query-events.ts">list</a>({ ...params }) -> QueryEventListResponse</code>
- <code title="get /rest/v1/query-events/capabilities">client.queryEvents.<a href="./src/resources/query-events.ts">capabilities</a>() -> QueryEventCapabilitiesResponse</code>
- <code title="get /rest/v1/query-events/query-catalog">client.queryEvents.<a href="./src/resources/query-events.ts">catalog</a>() -> QueryEventCatalogResponse</code>
- <code title="get /rest/v1/query-events/property-suggestions">client.queryEvents.<a href="./src/resources/query-events.ts">propertySuggestions</a>({ ...params }) -> QueryEventPropertySuggestionsResponse</code>
- <code title="get /rest/v1/query-events/event-names">client.queryEvents.<a href="./src/resources/query-events.ts">eventNames</a>() -> QueryEventEventNamesResponse</code>
- <code title="get /rest/v1/query-events/occurrence">client.queryEvents.<a href="./src/resources/query-events.ts">occurrence</a>({ ...params }) -> QueryEventOccurrenceResponse | null</code>
- <code title="get /rest/v1/query-events/export">client.queryEvents.<a href="./src/resources/query-events.ts">export</a>({ ...params }) -> QueryEventExportResponse</code>

# QueryDispatches

Types:

- <code><a href="./src/resources/query-dispatches.ts">QueryDispatchCapabilitiesResponse</a></code>
- <code><a href="./src/resources/query-dispatches.ts">QueryDispatchBreakdownResponse</a></code>
- <code><a href="./src/resources/query-dispatches.ts">QueryDispatchFacetValuesResponse</a></code>
- <code><a href="./src/resources/query-dispatches.ts">QueryDispatchPropertySuggestionsResponse</a></code>

Methods:

- <code title="get /rest/v1/query-dispatches/capabilities">client.queryDispatches.<a href="./src/resources/query-dispatches.ts">capabilities</a>() -> QueryDispatchCapabilitiesResponse</code>
- <code title="get /rest/v1/query-dispatches/breakdown">client.queryDispatches.<a href="./src/resources/query-dispatches.ts">breakdown</a>({ ...params }) -> QueryDispatchBreakdownResponse</code>
- <code title="get /rest/v1/query-dispatches/facet-values">client.queryDispatches.<a href="./src/resources/query-dispatches.ts">facetValues</a>({ ...params }) -> QueryDispatchFacetValuesResponse</code>
- <code title="get /rest/v1/query-dispatches/property-suggestions">client.queryDispatches.<a href="./src/resources/query-dispatches.ts">propertySuggestions</a>({ ...params }) -> QueryDispatchPropertySuggestionsResponse</code>

# QueryVisitors

Types:

- <code><a href="./src/resources/query-visitors.ts">QueryVisitorListResponse</a></code>
- <code><a href="./src/resources/query-visitors.ts">QueryVisitorCapabilitiesResponse</a></code>
- <code><a href="./src/resources/query-visitors.ts">QueryVisitorProfileSearchResponse</a></code>

Methods:

- <code title="get /rest/v1/query-visitors">client.queryVisitors.<a href="./src/resources/query-visitors.ts">list</a>({ ...params }) -> QueryVisitorListResponse</code>
- <code title="get /rest/v1/query-visitors/capabilities">client.queryVisitors.<a href="./src/resources/query-visitors.ts">capabilities</a>() -> QueryVisitorCapabilitiesResponse</code>
- <code title="get /rest/v1/query-visitors/profile-search">client.queryVisitors.<a href="./src/resources/query-visitors.ts">profileSearch</a>({ ...params }) -> QueryVisitorProfileSearchResponse</code>

# VisitorProfiles

Types:

- <code><a href="./src/resources/visitor-profiles.ts">VisitorProfileRetrieveResponse</a></code>

Methods:

- <code title="get /rest/v1/visitor-profiles/{id}">client.visitorProfiles.<a href="./src/resources/visitor-profiles.ts">retrieve</a>(id) -> VisitorProfileRetrieveResponse</code>

# Insights

Types:

- <code><a href="./src/resources/insights.ts">InsightListResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightCreateResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightRetrieveResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightUpdateResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightDeleteResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightCapabilitiesResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightResultsResponse</a></code>
- <code><a href="./src/resources/insights.ts">InsightPreviewResponse</a></code>

Methods:

- <code title="get /rest/v1/insights">client.insights.<a href="./src/resources/insights.ts">list</a>({ ...params }) -> InsightListResponsesCursor</code>
- <code title="post /rest/v1/insights">client.insights.<a href="./src/resources/insights.ts">create</a>({ ...params }) -> InsightCreateResponse</code>
- <code title="get /rest/v1/insights/{id}">client.insights.<a href="./src/resources/insights.ts">retrieve</a>(id) -> InsightRetrieveResponse</code>
- <code title="patch /rest/v1/insights/{id}">client.insights.<a href="./src/resources/insights.ts">update</a>(id, { ...params }) -> InsightUpdateResponse</code>
- <code title="delete /rest/v1/insights/{id}">client.insights.<a href="./src/resources/insights.ts">delete</a>(id, { ...params }) -> InsightDeleteResponse</code>
- <code title="get /rest/v1/insights/capabilities">client.insights.<a href="./src/resources/insights.ts">capabilities</a>() -> InsightCapabilitiesResponse</code>
- <code title="get /rest/v1/insights/{id}/result">client.insights.<a href="./src/resources/insights.ts">results</a>(id, { ...params }) -> InsightResultsResponse</code>
- <code title="get /rest/v1/insights/preview">client.insights.<a href="./src/resources/insights.ts">preview</a>({ ...params }) -> InsightPreviewResponse</code>

# JourneyFlows

Types:

- <code><a href="./src/resources/journey-flows.ts">JourneyFlowListResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowCreateResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowRetrieveResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowUpdateResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowDeleteResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowCapabilitiesResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowResultsResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowExportResponse</a></code>
- <code><a href="./src/resources/journey-flows.ts">JourneyFlowPreviewResponse</a></code>

Methods:

- <code title="get /rest/v1/journey-flows">client.journeyFlows.<a href="./src/resources/journey-flows.ts">list</a>({ ...params }) -> JourneyFlowListResponsesCursor</code>
- <code title="post /rest/v1/journey-flows">client.journeyFlows.<a href="./src/resources/journey-flows.ts">create</a>({ ...params }) -> JourneyFlowCreateResponse</code>
- <code title="get /rest/v1/journey-flows/{id}">client.journeyFlows.<a href="./src/resources/journey-flows.ts">retrieve</a>(id) -> JourneyFlowRetrieveResponse</code>
- <code title="patch /rest/v1/journey-flows/{id}">client.journeyFlows.<a href="./src/resources/journey-flows.ts">update</a>(id, { ...params }) -> JourneyFlowUpdateResponse</code>
- <code title="delete /rest/v1/journey-flows/{id}">client.journeyFlows.<a href="./src/resources/journey-flows.ts">delete</a>(id, { ...params }) -> JourneyFlowDeleteResponse</code>
- <code title="get /rest/v1/journey-flows/capabilities">client.journeyFlows.<a href="./src/resources/journey-flows.ts">capabilities</a>() -> JourneyFlowCapabilitiesResponse</code>
- <code title="get /rest/v1/journey-flows/{id}/result">client.journeyFlows.<a href="./src/resources/journey-flows.ts">results</a>(id, { ...params }) -> JourneyFlowResultsResponse</code>
- <code title="get /rest/v1/journey-flows/{id}/export">client.journeyFlows.<a href="./src/resources/journey-flows.ts">export</a>(id, { ...params }) -> JourneyFlowExportResponse</code>
- <code title="get /rest/v1/journey-flows/preview">client.journeyFlows.<a href="./src/resources/journey-flows.ts">preview</a>({ ...params }) -> JourneyFlowPreviewResponse</code>

# Surveys

Types:

- <code><a href="./src/resources/surveys.ts">SurveyListResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyCreateResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyRetrieveResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyUpdateResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyDeleteResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyDuplicateResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyPublishResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyCloseResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveySummaryResponse</a></code>
- <code><a href="./src/resources/surveys.ts">SurveyResultsResponse</a></code>

Methods:

- <code title="get /rest/v1/surveys">client.surveys.<a href="./src/resources/surveys.ts">list</a>({ ...params }) -> SurveyListResponsesCursor</code>
- <code title="post /rest/v1/surveys">client.surveys.<a href="./src/resources/surveys.ts">create</a>({ ...params }) -> SurveyCreateResponse</code>
- <code title="get /rest/v1/surveys/{id}">client.surveys.<a href="./src/resources/surveys.ts">retrieve</a>(id) -> SurveyRetrieveResponse</code>
- <code title="patch /rest/v1/surveys/{id}">client.surveys.<a href="./src/resources/surveys.ts">update</a>(id, { ...params }) -> SurveyUpdateResponse</code>
- <code title="delete /rest/v1/surveys/{id}">client.surveys.<a href="./src/resources/surveys.ts">delete</a>(id) -> SurveyDeleteResponse</code>
- <code title="post /rest/v1/surveys/{id}/duplicate">client.surveys.<a href="./src/resources/surveys.ts">duplicate</a>(id) -> SurveyDuplicateResponse</code>
- <code title="post /rest/v1/surveys/{id}/publish">client.surveys.<a href="./src/resources/surveys.ts">publish</a>(id, { ...params }) -> SurveyPublishResponse</code>
- <code title="post /rest/v1/surveys/{id}/close">client.surveys.<a href="./src/resources/surveys.ts">close</a>(id, { ...params }) -> SurveyCloseResponse</code>
- <code title="get /rest/v1/surveys/{id}/summary">client.surveys.<a href="./src/resources/surveys.ts">summary</a>(id, { ...params }) -> SurveySummaryResponse</code>
- <code title="get /rest/v1/surveys/{id}/results">client.surveys.<a href="./src/resources/surveys.ts">results</a>(id, { ...params }) -> SurveyResultsResponse</code>

# Audiences

Types:

- <code><a href="./src/resources/audiences.ts">AudienceListResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceCreateResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceRetrieveResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceUpdateResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceDeleteResponse</a></code>
- <code><a href="./src/resources/audiences.ts">AudienceDuplicateResponse</a></code>

Methods:

- <code title="get /rest/v1/audiences">client.audiences.<a href="./src/resources/audiences.ts">list</a>({ ...params }) -> AudienceListResponsesCursor</code>
- <code title="post /rest/v1/audiences">client.audiences.<a href="./src/resources/audiences.ts">create</a>({ ...params }) -> AudienceCreateResponse</code>
- <code title="get /rest/v1/audiences/{id}">client.audiences.<a href="./src/resources/audiences.ts">retrieve</a>(id) -> AudienceRetrieveResponse</code>
- <code title="patch /rest/v1/audiences/{id}">client.audiences.<a href="./src/resources/audiences.ts">update</a>(id, { ...params }) -> AudienceUpdateResponse</code>
- <code title="delete /rest/v1/audiences/{id}">client.audiences.<a href="./src/resources/audiences.ts">delete</a>(id) -> AudienceDeleteResponse</code>
- <code title="post /rest/v1/audiences/{id}/duplicate">client.audiences.<a href="./src/resources/audiences.ts">duplicate</a>(id) -> AudienceDuplicateResponse</code>

# TestEvents

Types:

- <code><a href="./src/resources/test-events.ts">TestEventListResponse</a></code>
- <code><a href="./src/resources/test-events.ts">TestEventCreateResponse</a></code>
- <code><a href="./src/resources/test-events.ts">TestEventRetrieveResponse</a></code>
- <code><a href="./src/resources/test-events.ts">TestEventDispatchesResponse</a></code>

Methods:

- <code title="get /rest/v1/test-events">client.testEvents.<a href="./src/resources/test-events.ts">list</a>({ ...params }) -> TestEventListResponsesCursor</code>
- <code title="post /rest/v1/test-events">client.testEvents.<a href="./src/resources/test-events.ts">create</a>({ ...params }) -> TestEventCreateResponse</code>
- <code title="get /rest/v1/test-events/{id}">client.testEvents.<a href="./src/resources/test-events.ts">retrieve</a>(id) -> TestEventRetrieveResponse</code>
- <code title="get /rest/v1/test-events/{id}/dispatches">client.testEvents.<a href="./src/resources/test-events.ts">dispatches</a>(id) -> TestEventDispatchesResponse</code>

# Issues

Types:

- <code><a href="./src/resources/issues.ts">IssueListResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueRetrieveResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueHistoryResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueSnoozeResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueIgnoreResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueResolveResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueReopenResponse</a></code>
- <code><a href="./src/resources/issues.ts">IssueAddVendorToCmpResponse</a></code>

Methods:

- <code title="get /rest/v1/issues">client.issues.<a href="./src/resources/issues.ts">list</a>({ ...params }) -> IssueListResponsesCursor</code>
- <code title="get /rest/v1/issues/{id}">client.issues.<a href="./src/resources/issues.ts">retrieve</a>(id) -> IssueRetrieveResponse</code>
- <code title="get /rest/v1/issues/{id}/history">client.issues.<a href="./src/resources/issues.ts">history</a>(id, { ...params }) -> IssueHistoryResponse</code>
- <code title="post /rest/v1/issues/{id}/snooze">client.issues.<a href="./src/resources/issues.ts">snooze</a>(id, { ...params }) -> IssueSnoozeResponse</code>
- <code title="post /rest/v1/issues/{id}/ignore">client.issues.<a href="./src/resources/issues.ts">ignore</a>(id, { ...params }) -> IssueIgnoreResponse</code>
- <code title="post /rest/v1/issues/{id}/resolve">client.issues.<a href="./src/resources/issues.ts">resolve</a>(id, { ...params }) -> IssueResolveResponse</code>
- <code title="post /rest/v1/issues/{id}/reopen">client.issues.<a href="./src/resources/issues.ts">reopen</a>(id) -> IssueReopenResponse</code>
- <code title="post /rest/v1/issues/{id}/add-vendor-to-cmp">client.issues.<a href="./src/resources/issues.ts">addVendorToCmp</a>(id, { ...params }) -> IssueAddVendorToCmpResponse</code>

# DataDeletions

Types:

- <code><a href="./src/resources/data-deletions.ts">DataDeletionCreateResponse</a></code>
- <code><a href="./src/resources/data-deletions.ts">DataDeletionRetrieveResponse</a></code>
- <code><a href="./src/resources/data-deletions.ts">DataDeletionCancelResponse</a></code>

Methods:

- <code title="post /rest/v1/data-deletions">client.dataDeletions.<a href="./src/resources/data-deletions.ts">create</a>({ ...params }) -> DataDeletionCreateResponse</code>
- <code title="get /rest/v1/data-deletions/{id}">client.dataDeletions.<a href="./src/resources/data-deletions.ts">retrieve</a>(id) -> DataDeletionRetrieveResponse</code>
- <code title="post /rest/v1/data-deletions/{id}/cancel">client.dataDeletions.<a href="./src/resources/data-deletions.ts">cancel</a>(id) -> DataDeletionCancelResponse</code>
