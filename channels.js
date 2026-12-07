/* Catálogo ampliado de canales ecuatorianos.
 * Solo se reproducen fuentes internas configuradas (HLS o embed autorizado).
 * Los canales sin fuente aparecen para selección, pero no se inventan URLs ni
 * se usan listas IPTV de procedencia/derechos no comprobados.
 */
window.TV_CHANNELS = [
  {
    id: 'oromar', name: 'Oromar TV', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Actualidad · Cultura', initials: 'OTV', color: '#2f9e87',
    streamUrl: 'https://stream.oromar.tv/hls/oromartv_hi/index.m3u8',
    fallbackUrls: [], embedUrl: '',
    description: 'Señal HLS directa catalogada para Oromar TV.',
    sourceType: 'HLS directo', sourceStatus: 'catalogued'
  },
  {
    id: 'teleamazonas', name: 'Teleamazonas', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Variedades', initials: 'TA', color: '#e7a52c',
    streamUrl: '', fallbackUrls: [],
    embedUrl: 'https://www.youtube.com/embed/live_stream?channel=UCCwRtme3lumNRQXMO2EvCvw&autoplay=1',
    description: 'Directo del canal mediante el reproductor incrustado de YouTube.',
    sourceType: 'Reproductor incrustado', sourceStatus: 'catalogued'
  },
  {
    id: 'ecuavisa', name: 'Ecuavisa', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Entretenimiento', initials: 'EC', color: '#2879c7',
    streamUrl: '', fallbackUrls: [], embedUrl: '',
    description: 'Canal agregado al catálogo. Fuente interna pendiente de verificación.',
    sourceType: 'Señal pendiente', sourceStatus: 'pending'
  },
  {
    id: 'rts', name: 'RTS', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Entretenimiento', initials: 'RTS', color: '#b83245',
    streamUrl: '', fallbackUrls: [],
    embedUrl: 'https://www.rts.com.ec/envivo/',
    description: 'Página oficial En Vivo de RTS cargada dentro del reproductor de ECUADOR TV MAX. La inserción depende de las políticas técnicas del sitio.',
    sourceType: 'Reproductor oficial RTS', sourceStatus: 'configured'
  },
  {
    id: 'tc', name: 'TC Televisión', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Variedades', initials: 'TC', color: '#3b73ad',
    streamUrl: '', fallbackUrls: [],
    embedUrl: 'https://tctelevision.com/envivo/',
    description: 'Página oficial EN VIVO de TC Televisión cargada dentro del reproductor de ECUADOR TV MAX. La inserción depende de las políticas técnicas del sitio.',
    sourceType: 'Reproductor oficial TC', sourceStatus: 'configured'
  },
  {
    id: 'gamavision', name: 'Gamavisión', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Entretenimiento', initials: 'GTV', color: '#8b5bb8',
    streamUrl: '', fallbackUrls: [],
    embedUrl: 'https://player.restream.io/?token=77cfdfc9c29942e885a36f6ea492123e',
    description: 'Reproductor Restream enlazado desde la página oficial de Gamavisión. Su disponibilidad depende de que la transmisión esté activa y de las reglas de inserción del proveedor.',
    sourceType: 'Restream oficial incrustado', sourceStatus: 'configured'
  },
  {
    id: 'ecuadortv', name: 'Ecuador TV', category: 'Nacional', region: 'Ecuador',
    tag: 'Información · Cultura', initials: 'ECTV', color: '#258b78',
    streamUrl: '', fallbackUrls: [], embedUrl: '',
    description: 'Canal agregado al catálogo. Fuente interna pendiente de verificación.',
    sourceType: 'Señal pendiente', sourceStatus: 'pending'
  },
  {
    id: 'rtu', name: 'RTU', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Información', initials: 'RTU', color: '#b58a34',
    streamUrl: '', fallbackUrls: [], embedUrl: '',
    description: 'Canal agregado al catálogo. Fuente interna pendiente de verificación.',
    sourceType: 'Señal pendiente', sourceStatus: 'pending'
  },
  {
    id: 'tvc', name: 'TVC', category: 'Nacional', region: 'Ecuador',
    tag: 'Noticias · Variedades', initials: 'TVC', color: '#397d9b',
    streamUrl: '', fallbackUrls: [], embedUrl: '',
    description: 'Canal agregado al catálogo. Fuente interna pendiente de verificación.',
    sourceType: 'Señal pendiente', sourceStatus: 'pending'
  },
  {
    id: 'telerama', name: 'Telerama', category: 'Nacional', region: 'Ecuador',
    tag: 'Cultura · Noticias', initials: 'TEL', color: '#a66b42',
    streamUrl: '', fallbackUrls: [], embedUrl: '',
    description: 'Canal agregado al catálogo. Fuente interna pendiente de verificación.',
    sourceType: 'Señal pendiente', sourceStatus: 'pending'
  }
];
