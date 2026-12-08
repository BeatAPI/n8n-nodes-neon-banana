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
    description: "Official BeatAPI integration for Neon Banana / Google Nano Banana 3 (launched Dec 8, 2026): 512–8K images, native transparent PNG, layered SVG, masked edits & HEX/font control.",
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
          { name: 'Generate / Edit Image', value: 'generate', action: 'Generate or edit image with Neon Banana' },
          { name: 'Get Task Result', value: 'getTask', action: 'Get BeatAPI task result' },
        ],
        default: 'generate',
      },
      {
        displayName: 'Model ID',
        name: 'model',
        type: 'string',
        default: process.env.BEATAPI_MODEL || 'nano-banana-3',
        displayOptions: { hide: { operation: ['getTask'] } },
        description: 'Live BeatAPI model ID (supported: nano-banana-2.1, nano-banana-pro, nano-banana-2; override when next-gen ships).',
      },
      {
        displayName: 'Prompt',
        name: 'prompt',
        type: 'string',
        typeOptions: { rows: 4 },
        default: '',
        required: true,
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Resolution',
        name: 'resolution',
        type: 'options',
        options: [{"name":"512","value":"512"},{"name":"1K","value":"1K"},{"name":"2K","value":"2K"},{"name":"4K","value":"4K"},{"name":"8K","value":"8K"}],
        default: "1K",
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Aspect Ratio',
        name: 'aspectRatio',
        type: 'options',
        options: [{"name":"1:1","value":"1:1"},{"name":"2:3","value":"2:3"},{"name":"3:2","value":"3:2"},{"name":"3:4","value":"3:4"},{"name":"4:3","value":"4:3"},{"name":"4:5","value":"4:5"},{"name":"5:4","value":"5:4"},{"name":"9:16","value":"9:16"},{"name":"16:9","value":"16:9"},{"name":"21:9","value":"21:9"},{"name":"1:4","value":"1:4"},{"name":"4:1","value":"4:1"},{"name":"1:8","value":"1:8"},{"name":"8:1","value":"8:1"},{"name":"auto","value":"auto"}],
        default: "1:1",
        displayOptions: { hide: { operation: ['getTask'] } },
      },
      {
        displayName: 'Reference Image URLs (Comma-Separated)',
        name: 'imageUrls',
        type: 'string',
        default: '',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Output Format',
        name: 'outputFormat',
        type: 'options',
        options: [
          { name: 'PNG', value: 'png' },
          { name: 'JPEG', value: 'jpeg' },
          { name: 'Layered SVG', value: 'svg' },
        ],
        default: 'png',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Background Mode',
        name: 'background',
        type: 'options',
        options: [
          { name: 'Auto', value: 'AUTO' },
          { name: 'Transparent (PNG Alpha)', value: 'TRANSPARENT' },
          { name: 'Opaque', value: 'OPAQUE' },
        ],
        default: 'AUTO',
        displayOptions: { show: { operation: ['generate'] } },
      },
      {
        displayName: 'Dedicated Task',
        name: 'task',
        type: 'options',
        options: [
          { name: 'Standard Generate / Edit', value: 'none' },
          { name: 'Layered Editable SVG (SVG_LAYERING)', value: 'SVG_LAYERING' },
          { name: 'Content-Preserving Upscale (UPSCALE)', value: 'UPSCALE' },
        ],
        default: 'none',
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
        const body: IDataObject = {
          model: this.getNodeParameter('model', i) as string,
          prompt: this.getNodeParameter('prompt', i) as string,
          resolution: this.getNodeParameter('resolution', i) as string,
          aspect_ratio: this.getNodeParameter('aspectRatio', i) as string,
        };
        const rawImgs = (this.getNodeParameter('imageUrls', i) as string).trim();
        if (rawImgs) {
          body.images = rawImgs.split(',').map((u) => u.trim()).filter(Boolean);
        }
        body.output_format = this.getNodeParameter('outputFormat', i) as string;
        const bg = this.getNodeParameter('background', i) as string;
        if (bg && bg !== 'AUTO') body.background = bg;
        const dedicatedTask = this.getNodeParameter('task', i) as string;
        if (dedicatedTask && dedicatedTask !== 'none') body.task = dedicatedTask;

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
