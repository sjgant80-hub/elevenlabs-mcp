#!/usr/bin/env node
import { Server } from '@modelcontextprotocol/sdk/server/index.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { CallToolRequestSchema, ListToolsRequestSchema } from '@modelcontextprotocol/sdk/types.js';

const TOOLS = [
  {
    "name": "getSpeechHistory",
    "description": "GET /v1/history · List Generated Items",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_size": {
          "type": "string"
        },
        "start_after_history_item_id": {
          "type": "string"
        },
        "voice_id": {
          "type": "string"
        },
        "model_id": {
          "type": "string"
        },
        "date_before_unix": {
          "type": "string"
        },
        "date_after_unix": {
          "type": "string"
        },
        "sort_direction": {
          "type": "string"
        },
        "search": {
          "type": "string"
        },
        "source": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getSpeechHistoryItemById",
    "description": "GET /v1/history/{history_item_id} · Get History Item",
    "inputSchema": {
      "type": "object",
      "properties": {
        "history_item_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "deleteSpeechHistoryItem",
    "description": "DELETE /v1/history/{history_item_id} · Delete History Item",
    "inputSchema": {
      "type": "object",
      "properties": {
        "history_item_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getAudioFullFromSpeechHistoryItem",
    "description": "GET /v1/history/{history_item_id}/audio · Get Audio From History Item",
    "inputSchema": {
      "type": "object",
      "properties": {
        "history_item_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "downloadSpeechHistoryItems",
    "description": "POST /v1/history/download · Download History Items",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "soundGeneration",
    "description": "POST /v1/sound-generation · Sound Generation",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "audioIsolation",
    "description": "POST /v1/audio-isolation · Audio Isolation",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getAudioIsolationHistory",
    "description": "GET /v1/audio-isolation/history · Get Audio Isolation History",
    "inputSchema": {
      "type": "object",
      "properties": {
        "page_size": {
          "type": "string"
        },
        "page": {
          "type": "string"
        },
        "search": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "deleteAudioIsolationHistoryItem",
    "description": "DELETE /v1/audio-isolation/history/{history_item_id} · Delete Audio Isolation History Item",
    "inputSchema": {
      "type": "object",
      "properties": {
        "history_item_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "audioIsolationStream",
    "description": "POST /v1/audio-isolation/stream · Audio Isolation Stream",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "deleteSample",
    "description": "DELETE /v1/voices/{voice_id}/samples/{sample_id} · Delete Sample",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "sample_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getAudioFromSample",
    "description": "GET /v1/voices/{voice_id}/samples/{sample_id}/audio · Get Audio From Sample",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "sample_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToSpeechFull",
    "description": "POST /v1/text-to-speech/{voice_id} · Text To Speech",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToSpeechFullWithTimestamps",
    "description": "POST /v1/text-to-speech/{voice_id}/with-timestamps · Text To Speech With Timestamps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToSpeechStream",
    "description": "POST /v1/text-to-speech/{voice_id}/stream · Text To Speech Streaming",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToSpeechStreamWithTimestamps",
    "description": "POST /v1/text-to-speech/{voice_id}/stream/with-timestamps · Text To Speech Streaming With Timestamps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToDialogue",
    "description": "POST /v1/text-to-dialogue · Text To Dialogue (Multi-Voice)",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToDialogueStream",
    "description": "POST /v1/text-to-dialogue/stream · Text To Dialogue (Multi-Voice) Streaming",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToDialogueStreamWithTimestamps",
    "description": "POST /v1/text-to-dialogue/stream/with-timestamps · Text To Dialogue Streaming With Timestamps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToDialogueFullWithTimestamps",
    "description": "POST /v1/text-to-dialogue/with-timestamps · Text To Dialogue With Timestamps",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "speechToSpeechFull",
    "description": "POST /v1/speech-to-speech/{voice_id} · Speech To Speech",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "speechToSpeechStream",
    "description": "POST /v1/speech-to-speech/{voice_id}/stream · Speech To Speech Streaming",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "enable_logging": {
          "type": "string"
        },
        "optimize_streaming_latency": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToVoice",
    "description": "POST /v1/text-to-voice/create-previews · [Deprecated] Generate A Voice Preview From Description",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "createVoice",
    "description": "POST /v1/text-to-voice · Create A New Voice From Voice Preview",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToVoiceDesign",
    "description": "POST /v1/text-to-voice/design · Design A Voice.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToVoiceRemix",
    "description": "POST /v1/text-to-voice/{voice_id}/remix · Remix A Voice.",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "output_format": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "textToVoicePreviewStream",
    "description": "GET /v1/text-to-voice/{generated_voice_id}/stream · Text To Voice Preview Streaming",
    "inputSchema": {
      "type": "object",
      "properties": {
        "generated_voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getUserInfo",
    "description": "GET /v1/user · Get User Info",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getUserSubscriptionInfo",
    "description": "GET /v1/user/subscription · Get User Subscription Info",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getVoiceSettingsDefault",
    "description": "GET /v1/voices/settings/default · Get Default Voice Settings.",
    "inputSchema": {
      "type": "object",
      "properties": {}
    }
  },
  {
    "name": "getVoiceSettings",
    "description": "GET /v1/voices/{voice_id}/settings · Get Voice Settings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "editVoiceSettings",
    "description": "POST /v1/voices/{voice_id}/settings/edit · Edit Voice Settings",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getVoices",
    "description": "GET /v1/voices · List Voices",
    "inputSchema": {
      "type": "object",
      "properties": {
        "show_legacy": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getVoiceById",
    "description": "GET /v1/voices/{voice_id} · Get Voice",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "with_settings": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "deleteVoice",
    "description": "DELETE /v1/voices/{voice_id} · Delete Voice",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "getUserVoicesV2",
    "description": "GET /v2/voices · Get Voices V2",
    "inputSchema": {
      "type": "object",
      "properties": {
        "next_page_token": {
          "type": "string"
        },
        "page_size": {
          "type": "string"
        },
        "search": {
          "type": "string"
        },
        "sort": {
          "type": "string"
        },
        "sort_direction": {
          "type": "string"
        },
        "voice_type": {
          "type": "string"
        },
        "category": {
          "type": "string"
        },
        "fine_tuning_state": {
          "type": "string"
        },
        "collection_id": {
          "type": "string"
        },
        "include_total_count": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "addVoice",
    "description": "POST /v1/voices/add · Add Voice",
    "inputSchema": {
      "type": "object",
      "properties": {
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "editVoice",
    "description": "POST /v1/voices/{voice_id}/edit · Edit Voice",
    "inputSchema": {
      "type": "object",
      "properties": {
        "voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "addSharingVoice",
    "description": "POST /v1/voices/add/{public_user_id}/{voice_id} · Add Shared Voice",
    "inputSchema": {
      "type": "object",
      "properties": {
        "public_user_id": {
          "type": "string"
        },
        "voice_id": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  },
  {
    "name": "createPodcast",
    "description": "POST /v1/studio/podcasts · Create Podcast",
    "inputSchema": {
      "type": "object",
      "properties": {
        "safety-identifier": {
          "type": "string"
        },
        "xi-api-key": {
          "type": "string"
        }
      }
    }
  }
];
const UPSTREAM = process.env.UPSTREAM || 'https://elevenlabs.io';
const APIKEY = process.env.ELEVENLABS_KEY || process.env.API_KEY || '';

const server = new Server({ name: 'elevenlabs-mcp', version: '1.0.0' }, { capabilities: { tools: {} } });
server.setRequestHandler(ListToolsRequestSchema, async () => ({ tools: TOOLS }));
server.setRequestHandler(CallToolRequestSchema, async (req) => {
  const tool = TOOLS.find(t => t.name === req.params.name);
  if (!tool) throw new Error('unknown tool');
  const args = req.params.arguments || {};
  const path = tool.description.match(/(GET|POST|PUT|PATCH|DELETE) (\S+)/) || [];
  const method = path[1] || 'GET';
  let url = new URL(path[2] || '/', UPSTREAM);
  for (const [k, v] of Object.entries(args)) if (typeof v === 'string' && url.pathname.includes('{' + k + '}')) url.pathname = url.pathname.replace('{' + k + '}', v);
  const opts = { method, headers: { Authorization: APIKEY ? 'Bearer ' + APIKEY : '' } };
  if (method !== 'GET' && Object.keys(args).length) { opts.body = JSON.stringify(args); opts.headers['Content-Type'] = 'application/json'; }
  const res = await fetch(url, opts);
  const txt = await res.text();
  return { content: [{ type: 'text', text: txt.slice(0, 4000) }] };
});

await server.connect(new StdioServerTransport());
console.error('elevenlabs-mcp v1.0.0 · stdio ready · 40 tools');
