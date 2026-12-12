import {test} from 'node:test';
import assert from 'node:assert/strict';
import {contactLink,contactLinks} from '../src/lib/contactLinks.ts';
test('telephone and email links, unsafe destinations rejected',()=>{assert.deepEqual(contactLink('+44 20 7946 0000'),{href:'tel:+442079460000',text:'+44 20 7946 0000'});assert.equal(contactLink('0044 20 7946 0000').href,'tel:+442079460000');assert.equal(contactLink('office@example.com').href,'mailto:office@example.com');for(const v of ['javascript:alert(1)','https://example.com','123','office@example.com?subject=x',''])assert.equal(contactLink(v),null);});
test('deduplicates identical email contacts',()=>{assert.equal(contactLinks({cta1Label:'Projects',cta1Email:'office@example.com',cta2Label:'Work',cta2Email:'OFFICE@example.com'}).length,1);assert.equal(contactLinks({cta1Label:'Office',cta1Email:'020 7946 0000',cta2Label:'Mobile',cta2Email:'07700 900123'})[1].label,'Mobile');});
