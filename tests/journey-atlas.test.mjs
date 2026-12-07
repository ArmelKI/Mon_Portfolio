import test from 'node:test';
import assert from 'node:assert/strict';
import { journeyTimeline } from '../src/data/chapters.js';
import { atlasStops, mapHeight, mapPoint, mapWidth, places, projection, views } from '../src/data/journey-atlas.js';

test('each map stop links to a real timeline entry and falls within its local view', () => {
  const timeline = new Set(journeyTimeline.map(step => step.id));
  assert.equal(new Set(atlasStops.map(stop => stop.id)).size, atlasStops.length);
  for (const stop of atlasStops) {
    assert.ok(timeline.has(stop.id), stop.id);
    const place = places[stop.at];
    const [x, y] = mapPoint(place, projection(views[place.region]));
    assert.ok(x > 0 && x < mapWidth && y > 0 && y < mapHeight, place.name);
  }
  assert.equal(atlasStops[0].id, 'toussiana');
  assert.equal(atlasStops[atlasStops.findIndex(stop => stop.at === 'chiba') + 1].at, 'bobo');
});

test('the world view preserves the actual longitude order of the destinations', () => {
  const frame = projection(views.world);
  const x = (place) => mapPoint(places[place], frame)[0];
  assert.ok(x('toussiana') < x('bobo') && x('bobo') < x('ouaga'));
  assert.ok(x('ouaga') < x('nancy') && x('nancy') < x('schiltigheim'));
  assert.ok(x('schiltigheim') < x('chiba'));
});
