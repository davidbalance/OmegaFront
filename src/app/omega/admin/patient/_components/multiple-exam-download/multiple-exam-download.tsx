'use client'

import { processBlob } from '@/app/order/[orderId]/_helpers/process-blob.helper'
import { getErrorMessage } from '@/lib/utils/errors'
import { MedicalFileZipPayload, MedicalTest } from '@/server/medical-test/server-types'
import { ActionIcon, Tooltip } from '@mantine/core'
import { notifications } from '@mantine/notifications'
import { IconCloudDownload, IconDownload } from '@tabler/icons-react'
import React, { useCallback, useState } from 'react'

type MultipleExamDownloadProps = {
    tests: MedicalTest[]
}

const MultipleExamDownload: React.FC<MultipleExamDownloadProps> = ({
    tests
}) => {

    const [loading, setLoading] = useState<boolean>(false)

    const handleDownload = useCallback(async () => {
        setLoading(true);
        try {
            const values: MedicalFileZipPayload[] = tests.filter(e => e.resultHasFile).map(e => ({
                examName: e.examName,
                fileType: "result",
                testId: e.testId
            }))
            await processBlob(values);
        } catch (error) {
            notifications.show({ message: getErrorMessage(error), color: 'red' });
        } finally {
            setLoading(false);
        }
    }, [tests])

    return (
        <Tooltip
            label='Descargar'
            withArrow>
            <ActionIcon
                size='sm'
                variant='light'
                loading={loading}
                onClick={handleDownload}>
                <IconCloudDownload />
            </ActionIcon>
        </Tooltip>
    )
}

export default MultipleExamDownload