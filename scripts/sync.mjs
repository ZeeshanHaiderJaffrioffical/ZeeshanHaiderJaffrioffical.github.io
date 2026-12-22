// YouTube channel ki tamam videos data/videos.js mein likhta hai
import { writeFileSync } from 'node:fs';

const KEY = process.env.YT_API_KEY;
const CHANNEL = process.env.YT_CHANNEL || 'UCmFr_kOLge-KPmaDSHrRd_g'; // UC... channel ID ya @handle
if (!KEY) throw new Error('YT_API_KEY secret set nahi hai');

async function api(path, params) {
  const url = new URL('https://www.googleapis.com/youtube/v3/' + path);
  url.search = new URLSearchParams({ ...params, key: KEY });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${path}: ${res.status} ${await res.text()}`);
  return res.json();
}

const who = CHANNEL.startsWith('UC') ? { id: CHANNEL } : { forHandle: CHANNEL };
const channel = (await api('channels', { part: 'contentDetails', ...who })).items?.[0];
if (!channel) throw new Error('Channel nahi mila: ' + CHANNEL);

const videos = [];
let pageToken = '';
do {
  const page = await api('playlistItems', {
    part: 'snippet', maxResults: '50', pageToken,
    playlistId: channel.contentDetails.relatedPlaylists.uploads,
  });
  const ids = page.items.map(i => i.snippet.resourceId.videoId);
  if (ids.length) {
    const info = await api('videos', { part: 'snippet,liveStreamingDetails', id: ids.join(',') });
    for (const v of info.items)
      videos.push({ id: v.id, title: v.snippet.title, date: v.snippet.publishedAt, live: !!v.liveStreamingDetails });
  }
  pageToken = page.nextPageToken || '';
} while (pageToken);

if (!videos.length) throw new Error('Koi video nahi mili, purani file rehne di');
videos.sort((a, b) => b.date.localeCompare(a.date));
writeFileSync('data/videos.js', 'window.VIDEOS = ' + JSON.stringify(videos, null, 1) + ';\n');
console.log(videos.length, 'videos saved');
