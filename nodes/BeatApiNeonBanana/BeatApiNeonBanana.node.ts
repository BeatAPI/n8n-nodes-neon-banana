import crypto from 'node:crypto';
import type { IDataObject, IExecuteFunctions, INodeExecutionData, INodeType, INodeTypeDescription } from 'n8n-workflow';

export class BeatApiNeonBanana implements INodeType {
  description: INodeTypeDescription = {
    displayName: 'BeatAPI Neon Banana',
    name: 'n8nnodesneonbanana',
    icon: 'file:beatapi.svg',
    group: ['transform'],
    version: 1,
    subtitle: '={{$parameter["operation"]}}',
    description: "Live BeatAPI integration for Neon Banana / Nano Banana 3 Beta (`nano-banana-3-beta`): 1K–8K from $0.025/img (up to 85% off Google list), transparent PNG, upscale, layers, PDF & video inputs.",
    defaults: { name: 'BeatAPI Neon Banana' },
    inputs: ['main'],
    outputs: ['main'],
    credentials: [{ name: 'beatApiApi', required: true }],
    properties: [
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        options: [
          { name: 'Generate / Edit Image', value: 'generate', action: 'Generate or edit image with nano-banana-3-beta' },
          { name: 'Upscale Image (2K–8K)', value: 'upscale', action: 'Upscale one image without redrawing' },
          { name: 'Split Image Layers (PNG)', value: 'layers', action: 'Split one image into background + transparent foreground layers' },
          { name: 'Get Task Result', value: 'getTask', action: 'Get BeatAPI task result' },
        ],
        default: 'generate',
      },
      {
        displayName: 'Model ID',
        name: 'model',
        type: 'string',
        default: process.env.BEATAPI_MODEL || 'nano-banana-3-beta',
        displayOptions: { hide: { operation: ['getTask'] } },
        description: 'Live BeatAPI model ID (default: nano-banana-3-beta; also supports nano-banana-2.1, nano-banana-pro).',
      },
      {
        displayName: 'Prompt',
        name: 'prompt',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        required: true,
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Optional Layer Split Prompt',
        name: 'layersPrompt',
        type: 'string',
        default: '',
        displayOptions: { show: { operation: ['layers'] } },
      },
      {
        displayName: 'Resolution',
        name: 'resolution',
        type: 'options',
        options: [
          { name: '1K ($0.025)', value: '1K' },
          { name: '2K ($0.025)', value: '2K' },
          { name: '4K ($0.035)', value: '4K' },
          { name: '8K ($0.05 · 85% off Google)', value: '8K' },
        ],
        default: '1K',
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspectRatio',
        type: 'options',
        options: [{"name":"1:1","value":"1:1"},{"name":"1:4","value":"1:4"},{"name":"1:8","value":"1:8"},{"name":"2:3","value":"2:3"},{"name":"3:2","value":"3:2"},{"name":"3:4","value":"3:4"},{"name":"4:1","value":"4:1"},{"name":"4:3","value":"4:3"},{"name":"4:5","value":"4:5"},{"name":"5:4","value":"5:4"},{"name":"8:1","value":"8:1"},{"name":"9:16","value":"9:16"},{"name":"16:9","value":"16:9"},{"name":"21:9","value":"21:9"},{"name":"auto","value":"auto"}],
        default: '1:1',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Output Format',
        name: 'outputFormat',
        type: 'options',
        options: [
          { name: 'PNG', value: 'png' },
          { name: 'JPEG (default at 8K)', value: 'jpeg' },
        ],
        default: 'png',
        displayOptions: { show: { operation: ['generate', 'upscale'] } },
      },
      {
        displayName: 'Background',
        name: 'background',
        type: 'options',
        options: [
          { name: 'Auto', value: 'auto' },
          { name: 'Opaque', value: 'opaque' },
          { name: 'Transparent (PNG Alpha)', value: 'transparent' },
        ],
        default: 'auto',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Reference Image URLs (Comma-Separated, up to 14)',
        name: 'imageUrls',
        type: 'string',
        default: '',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Source Image URL',
        name: 'sourceImageUrl',
        type: 'string',
        default: '',
        required: true,
        displayOptions: { show: { operation: ['upscale', 'layers'] } },
      },
      {
        displayName: 'PDF Document URLs (Comma-Separated, 1–3)',
        name: 'documentUrls',
        type: 'string',
        default: '',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Video URL (1 MP4 or Public YouTube URL)',
        name: 'videoUrl',
        type: 'string',
        default: '',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Task ID',
        name: 'taskId',
        type: 'string',
        default: '',
        required: true,
        displayOptions: { show: { operation: ['getTask'] } },
      },
      {
        displayName: 'Wait Until Completed',
        name: 'waitUntilDone',
        type: 'boolean',
        default: true,
      },
    ],
  };

  async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
    const items = this.getInputData();
    const out: INodeExecutionData[] = [];
    const creds = await this.getCredentials('beatApiApi');
    const baseUrl = String(creds.baseUrl || 'https://api.beatapi.io').replace(/\/+$/, '');

    for (let i = 0; i < items.length; i++) {
      const op = this.getNodeParameter('operation', i) as string;
      const wait = this.getNodeParameter('waitUntilDone', i) as boolean;

      let taskId: string;
      let latest: IDataObject;

      if (op === 'getTask') {
        taskId = this.getNodeParameter('taskId', i) as string;
        const res = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
          method: 'GET',
          url: `${baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`,
          json: true,
        })) as IDataObject;
        latest = (res.data as IDataObject) ?? res;
      } else {
        const model = this.getNodeParameter('model', i) as string;
        const resChoice = this.getNodeParameter('resolution', i) as string;
        const body: IDataObject = { model };

        if (op === 'upscale') {
          const src = (this.getNodeParameter('sourceImageUrl', i) as string).trim();
          body.images = [src];
          body.upscale = true;
          body.resolution = ['2K', '4K', '8K'].includes(resChoice) ? resChoice : '4K';
          body.output_format = this.getNodeParameter('outputFormat', i) as string;
        } else if (op === 'layers') {
          const src = (this.getNodeParameter('sourceImageUrl', i) as string).trim();
          const lp = (this.getNodeParameter('layersPrompt', i) as string).trim();
          body.images = [src];
          body.layers = true;
          body.resolution = ['1K', '2K'].includes(resChoice) ? resChoice : '2K';
          body.output_format = 'png';
          if (lp) body.prompt = lp;
        } else {
          const bg = this.getNodeParameter('background', i) as string;
          const fmt = bg === 'transparent' ? 'png' : (this.getNodeParameter('outputFormat', i) as string);
          body.prompt = this.getNodeParameter('prompt', i) as string;
          body.resolution = resChoice;
          body.aspect_ratio = this.getNodeParameter('aspectRatio', i) as string;
          body.output_format = fmt;
          if (bg && bg !== 'auto') body.background = bg;
          const rawImgs = (this.getNodeParameter('imageUrls', i) as string).trim();
          if (rawImgs) body.images = rawImgs.split(',').map((u) => u.trim()).filter(Boolean).slice(0, 14);
          const rawDocs = (this.getNodeParameter('documentUrls', i) as string).trim();
          if (rawDocs) body.documents = rawDocs.split(',').map((u) => u.trim()).filter(Boolean).slice(0, 3);
          const vid = (this.getNodeParameter('videoUrl', i) as string).trim();
          if (vid) body.videos = [vid];
        }

        const created = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
          method: 'POST',
          url: `${baseUrl}/v1/images/tasks`,
          headers: { 'Idempotency-Key': crypto.randomUUID() },
          body,
          json: true,
        })) as IDataObject;
        latest = (created.data as IDataObject) ?? created;
        taskId = String(latest.id);
      }

      if (wait) {
        const deadline = Date.now() + 600_000;
        while (
          latest.status !== 'succeeded' &&
          latest.status !== 'failed' &&
          latest.status !== 'canceled' &&
          Date.now() < deadline
        ) {
          const waitSec = Math.max(1, Number(latest.poll_after_seconds) || 6);
          await new Promise((r) => setTimeout(r, Math.min(waitSec * 1000, deadline - Date.now())));
          if (Date.now() >= deadline) break;
          const polled = (await this.helpers.httpRequestWithAuthentication.call(this, 'beatApiApi', {
            method: 'GET',
            url: `${baseUrl}/v1/tasks/${encodeURIComponent(taskId)}`,
            json: true,
          })) as IDataObject;
          latest = (polled.data as IDataObject) ?? polled;
        }
      }

      out.push({ json: latest, pairedItem: { item: i } });
    }

    return [out];
  }
}
