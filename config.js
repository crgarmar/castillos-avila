var config = {
    style: 'mapbox://styles/crisgarmar/cmfmxtp5d001k01s945sk4fyr',
    // leave commented to use Mapbox Standard Style
    accessToken: 'pk.eyJ1IjoiY3Jpc2dhcm1hciIsImEiOiJjbWZteGh2MHIwNWJiMmlzY2dzM2x4N2thIn0.6X67JjA2GTBd_7ZT7Dd3Gw',
    showMarkers: false,
    markerColor: '#3FB1CE',
    //projection: 'equirectangular',
    //Read more about available projections here
    //https://docs.mapbox.com/mapbox-gl-js/example/projections/
    inset: true,
    insetOptions: {
        markerColor: 'orange'
    },
    insetPosition: 'bottom-right',
    theme: 'dark',
    use3dTerrain: false, //set true for enabling 3D maps.
    auto: false,
    title: 'Castillos de la provincia de Ávila',
    subtitle: 'Storymaps de los principales castillos de Ávila',
    byline: 'Cristina García Martín',
    footer: 'Fuente: Wikipedia <br> Created using <a href="https://github.com/mapbox/storytelling" target="_blank">Mapbox Storytelling</a> template.',
    chapters: [
        {
            id: 'slug-style-id',
            alignment: 'right',
            hidden: false,
            title: 'Castillo de Arévalo',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d7/Ar%C3%A9valo_-_Castillo.jpg/500px-Ar%C3%A9valo_-_Castillo.jpg',
            description: 'El Castillo de Arévalo, también conocido como castillo de los Zúñiga, es una fortificación del siglo XV, localizada en Arévalo, al norte de la provincia de Ávila. Es propiedad del Ministerio de Agricultura, Pesca y Alimentación y gestionado por el Fondo de Garantía Agraria.',
            location: {
                center: [-4.72073903361587, 41.06964289752151],
                zoom: 9.5,
                pitch: 0,
                bearing: 0
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [
                // {
                //     layer: 'layer-name',
                //     opacity: 1,
                //     duration: 5000
                // }
            ],
            onChapterExit: [
                // {
                //     layer: 'layer-name',
                //     opacity: 0
                // }
            ]
        },
        {
            id: 'second-identifier',
            alignment: 'left',
            hidden: false,
            title: 'Castillo de la Triste Condesa',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/67/Castilloarenasdesanpedro.jpg/500px-Castilloarenasdesanpedro.jpg',
            description: 'El castillo de Arenas de San Pedro o de la Triste Condesa es una fortificación de estilo gótico emplazada en el municipio de Arenas de San Pedro, al sur de la provincia de Ávila.',
            location: {
                center: [-5.091956919693897, 40.20938431115513],
                zoom: 9.5,
                pitch: 0,
                bearing: -43.2,
                // flyTo additional controls-
                // These options control the flight curve, making it move
                // slowly and zoom out almost completely before starting
                // to pan.
                //speed: 2, // make the flying slow
                //curve: 1, // change the speed at which it zooms out
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'third-identifier',
            alignment: 'right',
            hidden: false,
            title: 'Castillo de Monbeltrán',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Mombeltr%C3%A1n-borgen_15.JPG/500px-Mombeltr%C3%A1n-borgen_15.JPG',
            description: 'El castillo de Mombeltrán o castillo de los duques de Alburquerque es un monumento de Mombeltrán, en la vertiente meridional de la sierra de Gredos. Fue erigido por Beltrán de la Cueva entre 1462 y 1474.',
            location: {
                center: [-5.018050861973009, 40.25736904744426],
                zoom: 9.5,
                pitch: 0,
                bearing: -43.2
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fourth-chapter',
            alignment: 'left',
            hidden: false,
            title: 'Castillo de los Dávila',
            image: 'https://upload.wikimedia.org/wikipedia/commons/2/26/%C3%81vila%2C_Palacio_D%C3%A1vila_02.jpg',
            description: 'El Palacio de los Dávila, o Palacio de los Abrantes, es un edificio de la ciudad de Ávila. Cuenta con el estatus de Bien de Interés Cultural.',
            location: {
                center: [-4.70047812823081, 40.65474451392305],
                zoom: 9.5,
                pitch: 0,
                bearing: -43.2
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        },
        {
            id: 'fith-chapter',
            alignment: 'right',
            hidden: false,
            title: 'Castillo de Valdecorneja',
            image: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Castillo_de_Valdecorneja%2C_Barco_de_%C3%81vila.jpg/500px-Castillo_de_Valdecorneja%2C_Barco_de_%C3%81vila.jpg',
            description: 'El castillo de El Barco de Ávila o castillo de Valdecorneja es un castillo originario del siglo XII que se sitúa dominando el río Tormes y el puente, en el punto más elevado del valle, y que actualmente pertenece al Ayuntamiento de El Barco de Ávila. El castillo forma una estampa muy bella con el puente que salva las aguas del Tormes.',
            location: {
                center: [-5.525104023134432, 40.358930582852466],
                zoom: 9.5,
                pitch: 0,
                bearing: -43.2
            },
            mapAnimation: 'flyTo',
            rotateAnimation: false,
            callback: '',
            onChapterEnter: [],
            onChapterExit: []
        }
    ]
};
