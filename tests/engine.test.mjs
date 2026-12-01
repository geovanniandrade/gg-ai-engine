import test from 'node:test';import assert from 'node:assert/strict';import {analyze,verifyEvidence,validateModelResult,capabilities} from '../src/index.mjs';
test('encontra indício com trecho literal',()=>{const text='A concessão exige aprovação do gestor.';const r=analyze(text).results[0];assert.equal(r.status,'indicio');assert.equal(verifyEvidence(text,r.evidence[0]),true)});
test('sem evidência não presume conformidade',()=>assert.equal(analyze('Documento genérico').matchRate,0));
test('não aceita trecho inventado',()=>{const r=validateModelResult('Texto real',JSON.stringify([{id:'AC-01',status:'indicio',evidence:[{quote:'Inventado',line:1}]}]));assert.equal(r[0].status,'incerto')});
test('rejeita identificador desconhecido',()=>assert.throws(()=>validateModelResult('Texto',JSON.stringify([{id:'X',status:'indicio',evidence:[]}]))));
test('rejeita texto vazio',()=>assert.throws(()=>analyze(' ')));
test('inferência ainda desativada',()=>assert.equal(capabilities().inferenceEnabled,false));
