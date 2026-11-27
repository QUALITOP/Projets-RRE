ol.proj.proj4.register(proj4);
//ol.proj.get("EPSG:26191").setExtent([346660.000000, 357732.060000, 410533.730000, 391091.804886]);
var wms_layers = [];


        var lyr_GoogleRoad_0 = new ol.layer.Tile({
            'title': 'Google Road',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=m&x={x}&y={y}&z={z}'
            })
        });

        var lyr_GoogleHybrid_1 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_LimiteProjetOumAzza_2 = new ol.format.GeoJSON();
var features_LimiteProjetOumAzza_2 = format_LimiteProjetOumAzza_2.readFeatures(json_LimiteProjetOumAzza_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetOumAzza_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetOumAzza_2.addFeatures(features_LimiteProjetOumAzza_2);
var lyr_LimiteProjetOumAzza_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetOumAzza_2, 
                style: style_LimiteProjetOumAzza_2,
                popuplayertitle: 'Limite Projet Oum Azza',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetOumAzza_2.png" /> Limite Projet Oum Azza'
            });
var format_LimiteProjetSidiYahyaZair_3 = new ol.format.GeoJSON();
var features_LimiteProjetSidiYahyaZair_3 = format_LimiteProjetSidiYahyaZair_3.readFeatures(json_LimiteProjetSidiYahyaZair_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetSidiYahyaZair_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetSidiYahyaZair_3.addFeatures(features_LimiteProjetSidiYahyaZair_3);
var lyr_LimiteProjetSidiYahyaZair_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetSidiYahyaZair_3, 
                style: style_LimiteProjetSidiYahyaZair_3,
                popuplayertitle: 'Limite Projet Sidi Yahya Zair',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetSidiYahyaZair_3.png" /> Limite Projet Sidi Yahya Zair'
            });
var format_LimiteProjetSkhirate_4 = new ol.format.GeoJSON();
var features_LimiteProjetSkhirate_4 = format_LimiteProjetSkhirate_4.readFeatures(json_LimiteProjetSkhirate_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetSkhirate_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetSkhirate_4.addFeatures(features_LimiteProjetSkhirate_4);
var lyr_LimiteProjetSkhirate_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetSkhirate_4, 
                style: style_LimiteProjetSkhirate_4,
                popuplayertitle: 'Limite Projet Skhirate',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetSkhirate_4.png" /> Limite Projet Skhirate'
            });
var format_LimitesdeslotsSkhirate_5 = new ol.format.GeoJSON();
var features_LimitesdeslotsSkhirate_5 = format_LimitesdeslotsSkhirate_5.readFeatures(json_LimitesdeslotsSkhirate_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimitesdeslotsSkhirate_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesdeslotsSkhirate_5.addFeatures(features_LimitesdeslotsSkhirate_5);
var lyr_LimitesdeslotsSkhirate_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesdeslotsSkhirate_5, 
                style: style_LimitesdeslotsSkhirate_5,
                popuplayertitle: 'Limites des lots Skhirate',
                interactive: true,
                title: '<img src="styles/legend/LimitesdeslotsSkhirate_5.png" /> Limites des lots Skhirate'
            });
var format_LimiteProjetAinJohraExtension_6 = new ol.format.GeoJSON();
var features_LimiteProjetAinJohraExtension_6 = format_LimiteProjetAinJohraExtension_6.readFeatures(json_LimiteProjetAinJohraExtension_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetAinJohraExtension_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetAinJohraExtension_6.addFeatures(features_LimiteProjetAinJohraExtension_6);
var lyr_LimiteProjetAinJohraExtension_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetAinJohraExtension_6, 
                style: style_LimiteProjetAinJohraExtension_6,
                popuplayertitle: 'Limite Projet Ain Johra Extension',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetAinJohraExtension_6.png" /> Limite Projet Ain Johra Extension'
            });
var format_LimiteProjetAinJohraExistante_7 = new ol.format.GeoJSON();
var features_LimiteProjetAinJohraExistante_7 = format_LimiteProjetAinJohraExistante_7.readFeatures(json_LimiteProjetAinJohraExistante_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetAinJohraExistante_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetAinJohraExistante_7.addFeatures(features_LimiteProjetAinJohraExistante_7);
var lyr_LimiteProjetAinJohraExistante_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetAinJohraExistante_7, 
                style: style_LimiteProjetAinJohraExistante_7,
                popuplayertitle: 'Limite Projet Ain Johra Existante',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetAinJohraExistante_7.png" /> Limite Projet Ain Johra Existante'
            });
var format_LimitedeslotsAinJohraExistante_8 = new ol.format.GeoJSON();
var features_LimitedeslotsAinJohraExistante_8 = format_LimitedeslotsAinJohraExistante_8.readFeatures(json_LimitedeslotsAinJohraExistante_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimitedeslotsAinJohraExistante_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitedeslotsAinJohraExistante_8.addFeatures(features_LimitedeslotsAinJohraExistante_8);
var lyr_LimitedeslotsAinJohraExistante_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitedeslotsAinJohraExistante_8, 
                style: style_LimitedeslotsAinJohraExistante_8,
                popuplayertitle: 'Limite des lots Ain Johra Existante',
                interactive: true,
                title: '<img src="styles/legend/LimitedeslotsAinJohraExistante_8.png" /> Limite des lots Ain Johra Existante'
            });
var format_LimiteProjet_9 = new ol.format.GeoJSON();
var features_LimiteProjet_9 = format_LimiteProjet_9.readFeatures(json_LimiteProjet_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjet_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjet_9.addFeatures(features_LimiteProjet_9);
var lyr_LimiteProjet_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjet_9, 
                style: style_LimiteProjet_9,
                popuplayertitle: 'Limite Projet',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjet_9.png" /> Limite Projet'
            });
var format_LimitesdeslotsBouknadel_10 = new ol.format.GeoJSON();
var features_LimitesdeslotsBouknadel_10 = format_LimitesdeslotsBouknadel_10.readFeatures(json_LimitesdeslotsBouknadel_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimitesdeslotsBouknadel_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitesdeslotsBouknadel_10.addFeatures(features_LimitesdeslotsBouknadel_10);
var lyr_LimitesdeslotsBouknadel_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitesdeslotsBouknadel_10, 
                style: style_LimitesdeslotsBouknadel_10,
                popuplayertitle: 'Limites des lots Bouknadel',
                interactive: true,
                title: '<img src="styles/legend/LimitesdeslotsBouknadel_10.png" /> Limites des lots Bouknadel'
            });
var format_LimiteProjetBouknadel1_11 = new ol.format.GeoJSON();
var features_LimiteProjetBouknadel1_11 = format_LimiteProjetBouknadel1_11.readFeatures(json_LimiteProjetBouknadel1_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimiteProjetBouknadel1_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimiteProjetBouknadel1_11.addFeatures(features_LimiteProjetBouknadel1_11);
var lyr_LimiteProjetBouknadel1_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimiteProjetBouknadel1_11, 
                style: style_LimiteProjetBouknadel1_11,
                popuplayertitle: 'Limite Projet Bouknadel 1',
                interactive: true,
                title: '<img src="styles/legend/LimiteProjetBouknadel1_11.png" /> Limite Projet Bouknadel 1'
            });
var format_LimitedeslotsBouknadel1_12 = new ol.format.GeoJSON();
var features_LimitedeslotsBouknadel1_12 = format_LimitedeslotsBouknadel1_12.readFeatures(json_LimitedeslotsBouknadel1_12, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:26191'});
var jsonSource_LimitedeslotsBouknadel1_12 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_LimitedeslotsBouknadel1_12.addFeatures(features_LimitedeslotsBouknadel1_12);
var lyr_LimitedeslotsBouknadel1_12 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_LimitedeslotsBouknadel1_12, 
                style: style_LimitedeslotsBouknadel1_12,
                popuplayertitle: 'Limite des lots Bouknadel 1',
                interactive: true,
                title: '<img src="styles/legend/LimitedeslotsBouknadel1_12.png" /> Limite des lots Bouknadel 1'
            });
var group_Bouknadel1 = new ol.layer.Group({
                                layers: [lyr_LimiteProjetBouknadel1_11,lyr_LimitedeslotsBouknadel1_12,],
                                fold: 'open',
                                title: 'Bouknadel 1'});
var group_Bouknadel2 = new ol.layer.Group({
                                layers: [lyr_LimiteProjet_9,lyr_LimitesdeslotsBouknadel_10,],
                                fold: 'open',
                                title: 'Bouknadel 2'});
var group_AinJohra = new ol.layer.Group({
                                layers: [lyr_LimiteProjetAinJohraExistante_7,lyr_LimitedeslotsAinJohraExistante_8,],
                                fold: 'open',
                                title: 'Ain Johra'});
var group_AinJohraExtension = new ol.layer.Group({
                                layers: [lyr_LimiteProjetAinJohraExtension_6,],
                                fold: 'open',
                                title: 'Ain Johra Extension'});
var group_Skhirate = new ol.layer.Group({
                                layers: [lyr_LimiteProjetSkhirate_4,lyr_LimitesdeslotsSkhirate_5,],
                                fold: 'open',
                                title: 'Skhirate'});
var group_SidiYahyaZair = new ol.layer.Group({
                                layers: [lyr_LimiteProjetSidiYahyaZair_3,],
                                fold: 'open',
                                title: 'Sidi Yahya Zair'});
var group_OumAzza = new ol.layer.Group({
                                layers: [lyr_LimiteProjetOumAzza_2,],
                                fold: 'open',
                                title: 'Oum Azza'});

lyr_GoogleRoad_0.setVisible(true);lyr_GoogleHybrid_1.setVisible(true);lyr_LimiteProjetOumAzza_2.setVisible(true);lyr_LimiteProjetSidiYahyaZair_3.setVisible(true);lyr_LimiteProjetSkhirate_4.setVisible(true);lyr_LimitesdeslotsSkhirate_5.setVisible(true);lyr_LimiteProjetAinJohraExtension_6.setVisible(true);lyr_LimiteProjetAinJohraExistante_7.setVisible(true);lyr_LimitedeslotsAinJohraExistante_8.setVisible(true);lyr_LimiteProjet_9.setVisible(true);lyr_LimitesdeslotsBouknadel_10.setVisible(true);lyr_LimiteProjetBouknadel1_11.setVisible(true);lyr_LimitedeslotsBouknadel1_12.setVisible(true);
var layersList = [lyr_GoogleRoad_0,lyr_GoogleHybrid_1,group_OumAzza,group_SidiYahyaZair,group_Skhirate,group_AinJohraExtension,group_AinJohra,group_Bouknadel2,group_Bouknadel1];
lyr_LimiteProjetOumAzza_2.set('fieldAliases', {'Layer': 'Layer', 'Titre': 'Titre', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', });
lyr_LimiteProjetSidiYahyaZair_3.set('fieldAliases', {'Layer': 'Layer', 'Titre': 'Titre', 'Date MAJ': 'Date MAJ', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Producteur': 'Producteur', });
lyr_LimiteProjetSkhirate_4.set('fieldAliases', {'Layer': 'Layer', 'Titre': 'Titre', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', });
lyr_LimitesdeslotsSkhirate_5.set('fieldAliases', {'id': 'id', 'Titre': 'Titre', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Date': 'Date', 'Producteur': 'Producteur', });
lyr_LimiteProjetAinJohraExtension_6.set('fieldAliases', {'Layer': 'Layer', 'Titre': 'Titre', 'Date MAJ': 'Date MAJ', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Producteur': 'Producteur', });
lyr_LimiteProjetAinJohraExistante_7.set('fieldAliases', {'Layer': 'Layer', 'Titre': 'Titre', 'Date MAJ': 'Date MAJ', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Producteur': 'Producteur', 'auxiliary_storage_labeling_positionx': 'auxiliary_storage_labeling_positionx', 'auxiliary_storage_labeling_positiony': 'auxiliary_storage_labeling_positiony', 'auxiliary_storage_labeling_lineanchorpercent': 'auxiliary_storage_labeling_lineanchorpercent', 'auxiliary_storage_labeling_lineanchorclipping': 'auxiliary_storage_labeling_lineanchorclipping', 'auxiliary_storage_labeling_lineanchortype': 'auxiliary_storage_labeling_lineanchortype', 'auxiliary_storage_labeling_lineanchortextpoint': 'auxiliary_storage_labeling_lineanchortextpoint', });
lyr_LimitedeslotsAinJohraExistante_8.set('fieldAliases', {'Layer': 'Layer', 'Titre/Lot': 'Titre/Lot', 'Surface': 'Surface', 'Date MAJ': 'Date MAJ', 'Acquisitio': 'Acquisitio', 'Producteur': 'Producteur', });
lyr_LimiteProjet_9.set('fieldAliases', {'Layer': 'Layer', 'Surface': 'Surface', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', 'Titre': 'Titre', 'Acquisitio': 'Acquisitio', });
lyr_LimitesdeslotsBouknadel_10.set('fieldAliases', {'id': 'id', 'Titre/Lot': 'Titre/Lot', 'Surface': 'Surface', 'Acquisitio': 'Acquisitio', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', });
lyr_LimiteProjetBouknadel1_11.set('fieldAliases', {'Layer': 'Layer', 'Surface': 'Surface', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', 'Titre': 'Titre', 'Acquisitio': 'Acquisitio', });
lyr_LimitedeslotsBouknadel1_12.set('fieldAliases', {'Layer': 'Layer', 'Surface': 'Surface', 'Date MAJ': 'Date MAJ', 'Producteur': 'Producteur', 'Titre': 'Titre', 'Acquisitio': 'Acquisitio', });
lyr_LimiteProjetOumAzza_2.set('fieldImages', {'Layer': 'TextEdit', 'Titre': 'TextEdit', 'Surface': '', 'Acquisitio': '', 'Date MAJ': '', 'Producteur': '', });
lyr_LimiteProjetSidiYahyaZair_3.set('fieldImages', {'Layer': 'TextEdit', 'Titre': 'TextEdit', 'Date MAJ': '', 'Surface': '', 'Acquisitio': '', 'Producteur': '', });
lyr_LimiteProjetSkhirate_4.set('fieldImages', {'Layer': 'TextEdit', 'Titre': 'TextEdit', 'Surface': '', 'Acquisitio': '', 'Date MAJ': '', 'Producteur': '', });
lyr_LimitesdeslotsSkhirate_5.set('fieldImages', {'id': 'TextEdit', 'Titre': 'TextEdit', 'Surface': 'TextEdit', 'Acquisitio': 'TextEdit', 'Date': 'DateTime', 'Producteur': 'TextEdit', });
lyr_LimiteProjetAinJohraExtension_6.set('fieldImages', {'Layer': 'TextEdit', 'Titre': 'TextEdit', 'Date MAJ': '', 'Surface': '', 'Acquisitio': '', 'Producteur': '', });
lyr_LimiteProjetAinJohraExistante_7.set('fieldImages', {'Layer': 'TextEdit', 'Titre': 'TextEdit', 'Date MAJ': '', 'Surface': '', 'Acquisitio': '', 'Producteur': '', 'auxiliary_storage_labeling_positionx': 'Hidden', 'auxiliary_storage_labeling_positiony': 'Hidden', 'auxiliary_storage_labeling_lineanchorpercent': '', 'auxiliary_storage_labeling_lineanchorclipping': '', 'auxiliary_storage_labeling_lineanchortype': '', 'auxiliary_storage_labeling_lineanchortextpoint': '', });
lyr_LimitedeslotsAinJohraExistante_8.set('fieldImages', {'Layer': 'TextEdit', 'Titre/Lot': 'TextEdit', 'Surface': '', 'Date MAJ': '', 'Acquisitio': '', 'Producteur': '', });
lyr_LimiteProjet_9.set('fieldImages', {'Layer': 'TextEdit', 'Surface': 'TextEdit', 'Date MAJ': 'DateTime', 'Producteur': 'TextEdit', 'Titre': 'TextEdit', 'Acquisitio': '', });
lyr_LimitesdeslotsBouknadel_10.set('fieldImages', {'id': 'TextEdit', 'Titre/Lot': 'TextEdit', 'Surface': '', 'Acquisitio': '', 'Date MAJ': '', 'Producteur': '', });
lyr_LimiteProjetBouknadel1_11.set('fieldImages', {'Layer': 'TextEdit', 'Surface': 'TextEdit', 'Date MAJ': 'DateTime', 'Producteur': 'TextEdit', 'Titre': 'TextEdit', 'Acquisitio': '', });
lyr_LimitedeslotsBouknadel1_12.set('fieldImages', {'Layer': 'TextEdit', 'Surface': 'TextEdit', 'Date MAJ': 'DateTime', 'Producteur': 'TextEdit', 'Titre': 'TextEdit', 'Acquisitio': '', });
lyr_LimiteProjetOumAzza_2.set('fieldLabels', {'Layer': 'no label', 'Titre': 'inline label - always visible', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjetSidiYahyaZair_3.set('fieldLabels', {'Layer': 'no label', 'Titre': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjetSkhirate_4.set('fieldLabels', {'Layer': 'no label', 'Titre': 'inline label - always visible', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimitesdeslotsSkhirate_5.set('fieldLabels', {'id': 'no label', 'Titre': 'inline label - always visible', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Date': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjetAinJohraExtension_6.set('fieldLabels', {'Layer': 'no label', 'Titre': 'inline label - always visible', 'Date MAJ': 'inline label - visible with data', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjetAinJohraExistante_7.set('fieldLabels', {'Layer': 'no label', 'Titre': 'inline label - always visible', 'Date MAJ': 'inline label - visible with data', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', 'auxiliary_storage_labeling_lineanchorpercent': 'no label', 'auxiliary_storage_labeling_lineanchorclipping': 'no label', 'auxiliary_storage_labeling_lineanchortype': 'no label', 'auxiliary_storage_labeling_lineanchortextpoint': 'no label', });
lyr_LimitedeslotsAinJohraExistante_8.set('fieldLabels', {'Layer': 'no label', 'Titre/Lot': 'inline label - always visible', 'Surface': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjet_9.set('fieldLabels', {'Layer': 'no label', 'Surface': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', 'Titre': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', });
lyr_LimitesdeslotsBouknadel_10.set('fieldLabels', {'id': 'no label', 'Titre/Lot': 'inline label - always visible', 'Surface': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', });
lyr_LimiteProjetBouknadel1_11.set('fieldLabels', {'Layer': 'no label', 'Surface': 'inline label - visible with data', 'Date MAJ': 'inline label - visible with data', 'Producteur': 'inline label - visible with data', 'Titre': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', });
lyr_LimitedeslotsBouknadel1_12.set('fieldLabels', {'Layer': 'no label', 'Surface': 'inline label - always visible', 'Date MAJ': 'inline label - always visible', 'Producteur': 'inline label - visible with data', 'Titre': 'inline label - visible with data', 'Acquisitio': 'inline label - visible with data', });
lyr_LimitedeslotsBouknadel1_12.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});