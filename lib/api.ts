import { API_BASE } from './env';

async function json<T>(res: Response): Promise<T>{
  if (!res.ok) {
    let msg = `HTTP ${res.status}`;
    try { const data = await res.json(); msg += `: ${JSON.stringify(data)}`; } catch {}
    throw new Error(msg);
  }
  return res.json() as any;
}

export const api = {
  health: () => fetch(`${API_BASE}/health`).then(json),
  status: () => fetch(`${API_BASE}/api/v1/test/status`).then(json),
  packs: () => fetch(`${API_BASE}/api/v1/packs`).then(json),
  buyPacks: (body: {user_id:number, pack_code:'NORMAL'|'SUPERIOR', quantity:number}) =>
    fetch(`${API_BASE}/api/v1/packs/purchase`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(async res => {
      if (res.status === 402) {
        const pr = await res.json();
        throw Object.assign(new Error('402 Payment Required'), { x402: pr });
      }
      return json(res);
    }),
  userById: (id:number) => fetch(`${API_BASE}/api/v1/users/${id}`).then(json),
  userIdByWallet: (wallet:string) => fetch(`${API_BASE}/api/v1/users/id?wallet=${encodeURIComponent(wallet)}`).then(json),
  userCards: (id:number) => fetch(`${API_BASE}/api/v1/users/${id}/cards`).then(json),
  decks: (userId:number) => fetch(`${API_BASE}/api/v1/decks/${userId}`).then(json),
  createDeck: (body:{user_id:number,name:string,cards:{card_id:number,qty:number}[]}) =>
    fetch(`${API_BASE}/api/v1/decks`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  setActiveDeck: (body:{user_id:number, deck_id:number}) =>
    fetch(`${API_BASE}/api/v1/decks/set-active`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  createLobby: (body:{creator_user_id:number, bet_amount_sol:number}) =>
    fetch(`${API_BASE}/api/v1/lobbies`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(async res => {
      if (res.status === 402) {
        const pr = await res.json();
        throw Object.assign(new Error('402 Payment Required'), { x402: pr });
      }
      return json(res);
    }),
  joinLobby: (id:number, body:{user_id:number}) =>
    fetch(`${API_BASE}/api/v1/lobbies/${id}/join`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(async res => {
      if (res.status === 402) {
        const pr = await res.json();
        throw Object.assign(new Error('402 Payment Required'), { x402: pr });
      }
      return json(res);
    }),
  lobby: (id:number) => fetch(`${API_BASE}/api/v1/lobbies/${id}`).then(json),
  startMatch: (body:{lobby_id:number}) =>
    fetch(`${API_BASE}/api/v1/matches/start`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  matchState: (id:number, viewer_user_id:number) =>
    fetch(`${API_BASE}/api/v1/matches/${id}/state?viewer_user_id=${viewer_user_id}`).then(json),
  summon: (id:number, body:{user_id:number, instance_id:number, position:'ATTACK'|'DEFENSE'}) =>
    fetch(`${API_BASE}/api/v1/matches/${id}/action/summon`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  setPosition: (id:number, body:{user_id:number, instance_id:number, position:'ATTACK'|'DEFENSE'}) =>
    fetch(`${API_BASE}/api/v1/matches/${id}/action/set-position`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  attack: (id:number, body:{user_id:number, attacker_id:number, defender_id:number|null}) =>
    fetch(`${API_BASE}/api/v1/matches/${id}/action/attack`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  endTurn: (id:number, body:{user_id:number}) =>
    fetch(`${API_BASE}/api/v1/matches/${id}/action/end-turn`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
  finishMatch: (id:number) => fetch(`${API_BASE}/api/v1/matches/${id}/finish`, { method:'POST' }).then(json),
  // Auth
  nonce: (wallet:string) => fetch(`${API_BASE}/api/v1/auth/nonce?wallet=${encodeURIComponent(wallet)}&chain=solana`).then(json),
  verify: (body:{wallet:string,chain:'solana',signature:string,message:string,username?:string}) =>
    fetch(`${API_BASE}/api/v1/auth/verify`, { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify(body) }).then(json),
};
