// ningrum.js — draws Ningrum the batik maker and Pak Darma the customer.
// Silhouette-first figures: kebaya, batik skirt, hair bun; Darma in a batik shirt and cap.
export function drawNingrum(ctx, x, y, walkPhase, facing) {
  const bob = walkPhase === null ? Math.sin(Date.now() / 900) * 1.5 : Math.abs(Math.sin(walkPhase)) * -4;
  const legSwing = walkPhase === null ? 0 : Math.sin(walkPhase) * 7;
  ctx.save();
  ctx.translate(x, y + bob);
  ctx.scale(facing, 1);
  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
  // batik skirt (long, indigo with parang hem)
  ctx.fillStyle = '#1d3a6e';
  ctx.beginPath(); ctx.moveTo(-16, -78); ctx.lineTo(16, -78); ctx.lineTo(24, 0); ctx.lineTo(-24, 0); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#d8c690'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-22, -14); ctx.quadraticCurveTo(0, -6, 22, -14); ctx.stroke();
  // legs peeking below the skirt while walking
  ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-7, -4); ctx.lineTo(-7 + legSwing, 0); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(7, -4); ctx.lineTo(7 - legSwing, 0); ctx.stroke();
  // kebaya top (deep maroon) with sash
  ctx.fillStyle = '#7a2430';
  ctx.beginPath(); ctx.moveTo(-15, -118); ctx.quadraticCurveTo(0, -126, 15, -118); ctx.lineTo(17, -78); ctx.lineTo(-17, -78); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#ffd98a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-15, -118); ctx.lineTo(15, -78); ctx.stroke();
  // arms — right arm reaches forward when she works
  ctx.strokeStyle = '#7a2430'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-13, -112); ctx.lineTo(-24, -88); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(13, -112); ctx.lineTo(26, -92); ctx.stroke();
  ctx.fillStyle = '#c98a5a';
  ctx.beginPath(); ctx.arc(-25, -86, 5, 0, Math.PI * 2); ctx.arc(27, -90, 5, 0, Math.PI * 2); ctx.fill();
  // head + hair bun + jasmine flower
  ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(0, -136, 14, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1108';
  ctx.beginPath(); ctx.arc(0, -140, 14, Math.PI, 0); ctx.fill(); // hair
  ctx.beginPath(); ctx.arc(0, -152, 7, 0, Math.PI * 2); ctx.fill(); // bun
  ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(6, -150, 3, 0, Math.PI * 2); ctx.fill(); // melati
  ctx.restore();
}

export function drawDarma(ctx, x, y) {
  // Pak Darma: round, cheerful, batik shirt, peci cap, holding a woven bag.
  ctx.save(); ctx.translate(x, y);
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.beginPath(); ctx.ellipse(0, 2, 30, 6, 0, 0, Math.PI * 2); ctx.fill();
  // sarong + shirt
  ctx.fillStyle = '#3a2a4a';
  ctx.beginPath(); ctx.moveTo(-18, -70); ctx.lineTo(18, -70); ctx.lineTo(24, 0); ctx.lineTo(-24, 0); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a5a2a';
  ctx.beginPath(); ctx.moveTo(-17, -112); ctx.quadraticCurveTo(0, -120, 17, -112); ctx.lineTo(19, -70); ctx.lineTo(-19, -70); ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#f2ddab'; ctx.lineWidth = 2;
  for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(i * 10 - 4, -108); ctx.lineTo(i * 10 + 4, -74); ctx.stroke(); }
  // arms + woven bag
  ctx.strokeStyle = '#8a5a2a'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-15, -106); ctx.lineTo(-26, -82); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(15, -106); ctx.lineTo(26, -84); ctx.stroke();
  ctx.fillStyle = '#c89b4a'; ctx.fillRect(24, -78, 20, 16);
  // head, smile, peci
  ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.arc(0, -130, 15, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#1c1108'; ctx.beginPath(); ctx.arc(0, -138, 15, Math.PI * 0.95, Math.PI * 2.05); ctx.fill();
  ctx.strokeStyle = '#1c1108'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(0, -128, 7, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke(); // smile
  ctx.fillStyle = '#1c1108';
  ctx.beginPath(); ctx.moveTo(-8, -138); ctx.lineTo(8, -138); ctx.lineTo(6, -132); ctx.lineTo(-6, -132); ctx.closePath(); ctx.fill(); // moustache hint
  ctx.restore();
}
