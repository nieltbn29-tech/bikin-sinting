var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_pipa_1 = new ol.format.GeoJSON();
var features_pipa_1 = format_pipa_1.readFeatures(json_pipa_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_pipa_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_pipa_1.addFeatures(features_pipa_1);
var lyr_pipa_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_pipa_1, 
                style: style_pipa_1,
                popuplayertitle: 'pipa',
                interactive: true,
    title: 'pipa<br />\
    <img src="styles/legend/pipa_1_0.png" /> hdpe<br />\
    <img src="styles/legend/pipa_1_1.png" /> pvc<br />' });
var format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2 = new ol.format.GeoJSON();
var features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2 = format_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.readFeatures(json_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.addFeatures(features_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2);
var lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2, 
                style: style_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2,
                popuplayertitle: 'TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17 (1)',
                interactive: true,
                title: '<img src="styles/legend/TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.png" /> TUGAS SURVEI KONDISI WATER METER PELANGGAN PDAM DI PERUMAHAN DUKU 2026-06-17 (1)'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_pipa_1.setVisible(true);lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_pipa_1,lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2];
lyr_pipa_1.set('fieldAliases', {'id': 'id', 'diameter': 'diameter', 'jenis': 'jenis', 'tgl pasang': 'tgl pasang', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.set('fieldAliases', {'Deployment': 'Deployment', 'Enumerator': 'Enumerator', 'Status': 'Status', 'Response Code': 'Response Code', 'Drafted On': 'Drafted On', 'Submitted On': 'Submitted On', 'Draft Name': 'Draft Name', 'Last Modified On': 'Last Modified On', 'Last Modified By': 'Last Modified By', 'Approval Level': 'Approval Level', 'Rejection message': 'Rejection message', 'Number of Rejections': 'Number of Rejections', 'Number of Edits': 'Number of Edits', 'IP Address': 'IP Address', 'Nama Surveyor': 'Nama Surveyor', 'Kelas': 'Kelas', 'Kelompok': 'Kelompok', 'Nama Pelanggan': 'Nama Pelanggan', 'ID Pelanggan': 'ID Pelanggan', 'Alamat': 'Alamat', 'Merek Water Meter': 'Merek Water Meter', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Kondisi Water Meter': 'Kondisi Water Meter', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify', 'Angka Stan Water Meter': 'Angka Stan Water Meter', 'Foto Water Meter Jarak Dekat': 'Foto Water Meter Jarak Dekat', 'Foto Water Meter Jarak jauh': 'Foto Water Meter Jarak jauh', 'Foto Rumah Pelanggan': 'Foto Rumah Pelanggan', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'Titik Koordinat Water Meter / Rumah Pelanggan (method)', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)', 'Catatan': 'Catatan', });
lyr_pipa_1.set('fieldImages', {'id': 'TextEdit', 'diameter': 'TextEdit', 'jenis': 'ValueMap', 'tgl pasang': 'DateTime', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.set('fieldImages', {'Deployment': 'TextEdit', 'Enumerator': 'TextEdit', 'Status': 'TextEdit', 'Response Code': 'TextEdit', 'Drafted On': 'DateTime', 'Submitted On': 'DateTime', 'Draft Name': 'TextEdit', 'Last Modified On': 'DateTime', 'Last Modified By': 'TextEdit', 'Approval Level': 'TextEdit', 'Rejection message': 'TextEdit', 'Number of Rejections': 'CheckBox', 'Number of Edits': 'CheckBox', 'IP Address': 'TextEdit', 'Nama Surveyor': 'TextEdit', 'Kelas': 'TextEdit', 'Kelompok': 'Range', 'Nama Pelanggan': 'TextEdit', 'ID Pelanggan': 'TextEdit', 'Alamat': 'TextEdit', 'Merek Water Meter': 'TextEdit', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'TextEdit', 'Kondisi Water Meter': 'TextEdit', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'TextEdit', 'Angka Stan Water Meter': 'TextEdit', 'Foto Water Meter Jarak Dekat': 'TextEdit', 'Foto Water Meter Jarak jauh': 'TextEdit', 'Foto Rumah Pelanggan': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'TextEdit', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'TextEdit', 'Catatan': 'TextEdit', });
lyr_pipa_1.set('fieldLabels', {'id': 'no label', 'diameter': 'no label', 'jenis': 'no label', 'tgl pasang': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.set('fieldLabels', {'Deployment': 'no label', 'Enumerator': 'no label', 'Status': 'no label', 'Response Code': 'no label', 'Drafted On': 'no label', 'Submitted On': 'no label', 'Draft Name': 'no label', 'Last Modified On': 'no label', 'Last Modified By': 'no label', 'Approval Level': 'no label', 'Rejection message': 'no label', 'Number of Rejections': 'no label', 'Number of Edits': 'no label', 'IP Address': 'no label', 'Nama Surveyor': 'no label', 'Kelas': 'no label', 'Kelompok': 'no label', 'Nama Pelanggan': 'no label', 'ID Pelanggan': 'no label', 'Alamat': 'no label', 'Merek Water Meter': 'no label', 'Merek Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Kondisi Water Meter': 'no label', 'Kondisi Water Meter (Lain (silakan spesifikasikan sesuai di lapangan)) - specify': 'no label', 'Angka Stan Water Meter': 'no label', 'Foto Water Meter Jarak Dekat': 'no label', 'Foto Water Meter Jarak jauh': 'no label', 'Foto Rumah Pelanggan': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (latitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (longitude)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (method)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (administrative region)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (accuracy)': 'no label', 'Titik Koordinat Water Meter / Rumah Pelanggan (altitude)': 'no label', 'Catatan': 'no label', });
lyr_TUGASSURVEIKONDISIWATERMETERPELANGGANPDAMDIPERUMAHANDUKU202606171_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});